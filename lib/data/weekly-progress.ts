import "server-only";

import { requireSession } from "@/lib/auth/dal";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export interface WeeklyProgress {
  weekNumber: number;
  listeningMinutes: number;
  speakingMinutes: number;
  codingProblems: number;
  mockSessions: number;
  applications: number;
  deliverables: string | null;
  evidenceLinks: string | null;
  weeklyWin: string | null;
  blockerAdjustment: string | null;
  updatedAt: string;
}

interface WeeklyProgressRow {
  week_number: number;
  listening_minutes: number;
  speaking_minutes: number;
  coding_problems: number;
  mock_sessions: number;
  applications: number;
  deliverables: string | null;
  evidence_links: string | null;
  weekly_win: string | null;
  blocker_adjustment: string | null;
  updated_at: string;
}

const SELECT_COLUMNS =
  "week_number, listening_minutes, speaking_minutes, coding_problems, mock_sessions, applications, deliverables, evidence_links, weekly_win, blocker_adjustment, updated_at";

function toWeeklyProgress(row: WeeklyProgressRow): WeeklyProgress {
  return {
    weekNumber: row.week_number,
    listeningMinutes: row.listening_minutes,
    speakingMinutes: row.speaking_minutes,
    codingProblems: row.coding_problems,
    mockSessions: row.mock_sessions,
    applications: row.applications,
    deliverables: row.deliverables,
    evidenceLinks: row.evidence_links,
    weeklyWin: row.weekly_win,
    blockerAdjustment: row.blocker_adjustment,
    updatedAt: row.updated_at,
  };
}

export async function getWeeklyProgress(weekNumber: number): Promise<WeeklyProgress | null> {
  await requireSession();

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("weekly_progress")
    .select(SELECT_COLUMNS)
    .eq("week_number", weekNumber)
    .maybeSingle();

  if (error) throw new Error(`Failed to load week ${weekNumber} progress: ${error.message}`);
  return data ? toWeeklyProgress(data) : null;
}

export async function getAllWeeklyProgress(): Promise<WeeklyProgress[]> {
  await requireSession();

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase.from("weekly_progress").select(SELECT_COLUMNS).order("week_number");

  if (error) throw new Error(`Failed to load weekly progress: ${error.message}`);
  return (data ?? []).map(toWeeklyProgress);
}

export interface WeeklyProgressInput {
  listeningMinutes?: number;
  speakingMinutes?: number;
  codingProblems?: number;
  mockSessions?: number;
  applications?: number;
  deliverables?: string | null;
  evidenceLinks?: string | null;
  weeklyWin?: string | null;
  blockerAdjustment?: string | null;
}

export async function upsertWeeklyProgress(
  weekNumber: number,
  input: WeeklyProgressInput
): Promise<WeeklyProgress> {
  await requireSession();

  if (weekNumber < 1 || weekNumber > 52) {
    throw new Error(`Invalid week number: ${weekNumber}`);
  }

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("weekly_progress")
    .upsert(
      {
        week_number: weekNumber,
        ...(input.listeningMinutes !== undefined && { listening_minutes: input.listeningMinutes }),
        ...(input.speakingMinutes !== undefined && { speaking_minutes: input.speakingMinutes }),
        ...(input.codingProblems !== undefined && { coding_problems: input.codingProblems }),
        ...(input.mockSessions !== undefined && { mock_sessions: input.mockSessions }),
        ...(input.applications !== undefined && { applications: input.applications }),
        ...(input.deliverables !== undefined && { deliverables: input.deliverables }),
        ...(input.evidenceLinks !== undefined && { evidence_links: input.evidenceLinks }),
        ...(input.weeklyWin !== undefined && { weekly_win: input.weeklyWin }),
        ...(input.blockerAdjustment !== undefined && { blocker_adjustment: input.blockerAdjustment }),
      },
      { onConflict: "week_number" }
    )
    .select(SELECT_COLUMNS)
    .single();

  if (error) throw new Error(`Failed to save week ${weekNumber} progress: ${error.message}`);
  return toWeeklyProgress(data);
}

/** Bulk-replaces all weekly_progress rows. Used by the import flow only. */
export async function replaceAllWeeklyProgress(rows: WeeklyProgress[]): Promise<void> {
  await requireSession();

  const supabase = getSupabaseServerClient();
  const { error: deleteError } = await supabase.from("weekly_progress").delete().gte("week_number", 1);
  if (deleteError) throw new Error(`Failed to clear weekly progress: ${deleteError.message}`);

  if (rows.length === 0) return;

  const { error: insertError } = await supabase.from("weekly_progress").insert(
    rows.map((row) => ({
      week_number: row.weekNumber,
      listening_minutes: row.listeningMinutes,
      speaking_minutes: row.speakingMinutes,
      coding_problems: row.codingProblems,
      mock_sessions: row.mockSessions,
      applications: row.applications,
      deliverables: row.deliverables,
      evidence_links: row.evidenceLinks,
      weekly_win: row.weeklyWin,
      blocker_adjustment: row.blockerAdjustment,
    }))
  );
  if (insertError) throw new Error(`Failed to import weekly progress: ${insertError.message}`);
}
