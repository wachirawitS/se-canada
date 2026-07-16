import "server-only";

import { requireSession } from "@/lib/auth/dal";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export interface AppSettings {
  programStartDate: string | null;
  timezone: string;
  updatedAt: string;
}

interface AppSettingsRow {
  program_start_date: string | null;
  timezone: string;
  updated_at: string;
}

function toAppSettings(row: AppSettingsRow): AppSettings {
  return {
    programStartDate: row.program_start_date,
    timezone: row.timezone,
    updatedAt: row.updated_at,
  };
}

export async function getSettings(): Promise<AppSettings> {
  await requireSession();

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("app_settings")
    .select("program_start_date, timezone, updated_at")
    .eq("id", 1)
    .single();

  if (error) throw new Error(`Failed to load settings: ${error.message}`);
  return toAppSettings(data);
}

export async function updateSettings(input: {
  programStartDate?: string | null;
  timezone?: string;
}): Promise<AppSettings> {
  await requireSession();

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("app_settings")
    .update({
      ...(input.programStartDate !== undefined && { program_start_date: input.programStartDate }),
      ...(input.timezone !== undefined && { timezone: input.timezone }),
    })
    .eq("id", 1)
    .select("program_start_date, timezone, updated_at")
    .single();

  if (error) throw new Error(`Failed to update settings: ${error.message}`);
  return toAppSettings(data);
}
