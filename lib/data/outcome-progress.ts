import "server-only";

import { requireSession } from "@/lib/auth/dal";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export interface OutcomeProgress {
  weekNumber: number;
  outcomeIndex: number;
  isCompleted: boolean;
  completedAt: string | null;
}

interface OutcomeProgressRow {
  week_number: number;
  outcome_index: number;
  is_completed: boolean;
  completed_at: string | null;
}

const SELECT_COLUMNS = "week_number, outcome_index, is_completed, completed_at";

function toOutcomeProgress(row: OutcomeProgressRow): OutcomeProgress {
  return {
    weekNumber: row.week_number,
    outcomeIndex: row.outcome_index,
    isCompleted: row.is_completed,
    completedAt: row.completed_at,
  };
}

export async function getOutcomeProgressForWeek(weekNumber: number): Promise<OutcomeProgress[]> {
  await requireSession();

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("outcome_progress")
    .select(SELECT_COLUMNS)
    .eq("week_number", weekNumber)
    .order("outcome_index");

  if (error) throw new Error(`Failed to load week ${weekNumber} outcomes: ${error.message}`);
  return (data ?? []).map(toOutcomeProgress);
}

export async function getAllOutcomeProgress(): Promise<OutcomeProgress[]> {
  await requireSession();

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("outcome_progress")
    .select(SELECT_COLUMNS)
    .order("week_number")
    .order("outcome_index");

  if (error) throw new Error(`Failed to load outcome progress: ${error.message}`);
  return (data ?? []).map(toOutcomeProgress);
}

export async function setOutcomeCompletion(
  weekNumber: number,
  outcomeIndex: number,
  isCompleted: boolean
): Promise<OutcomeProgress> {
  await requireSession();

  if (weekNumber < 1 || weekNumber > 52) {
    throw new Error(`Invalid week number: ${weekNumber}`);
  }
  if (outcomeIndex < 0 || outcomeIndex > 2) {
    throw new Error(`Invalid outcome index: ${outcomeIndex}`);
  }

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("outcome_progress")
    .upsert(
      {
        week_number: weekNumber,
        outcome_index: outcomeIndex,
        is_completed: isCompleted,
        completed_at: isCompleted ? new Date().toISOString() : null,
      },
      { onConflict: "week_number,outcome_index" }
    )
    .select(SELECT_COLUMNS)
    .single();

  if (error) throw new Error(`Failed to update outcome: ${error.message}`);
  return toOutcomeProgress(data);
}

/** Bulk-replaces all outcome_progress rows. Used by the import flow only. */
export async function replaceAllOutcomeProgress(rows: OutcomeProgress[]): Promise<void> {
  await requireSession();

  const supabase = getSupabaseServerClient();
  const { error: deleteError } = await supabase.from("outcome_progress").delete().gte("week_number", 1);
  if (deleteError) throw new Error(`Failed to clear outcome progress: ${deleteError.message}`);

  if (rows.length === 0) return;

  const { error: insertError } = await supabase.from("outcome_progress").insert(
    rows.map((row) => ({
      week_number: row.weekNumber,
      outcome_index: row.outcomeIndex,
      is_completed: row.isCompleted,
      completed_at: row.completedAt,
    }))
  );
  if (insertError) throw new Error(`Failed to import outcome progress: ${insertError.message}`);
}
