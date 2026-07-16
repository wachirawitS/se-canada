"use server";

import { revalidatePath } from "next/cache";
import { requireSession } from "@/lib/auth/dal";
import { upsertWeeklyProgress, type WeeklyProgressInput } from "@/lib/data/weekly-progress";
import { setOutcomeCompletion } from "@/lib/data/outcome-progress";

export interface SaveProgressState {
  error?: string;
  success?: boolean;
}

function numberOrUndefined(value: FormDataEntryValue | null): number | undefined {
  if (typeof value !== "string" || value.trim() === "") return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function textOrNull(value: FormDataEntryValue | null): string | null | undefined {
  if (typeof value !== "string") return undefined;
  return value.trim().length > 0 ? value : null;
}

export async function saveWeeklyProgress(
  weekNumber: number,
  _prevState: SaveProgressState,
  formData: FormData
): Promise<SaveProgressState> {
  await requireSession();

  const input: WeeklyProgressInput = {
    listeningMinutes: numberOrUndefined(formData.get("listeningMinutes")),
    speakingMinutes: numberOrUndefined(formData.get("speakingMinutes")),
    codingProblems: numberOrUndefined(formData.get("codingProblems")),
    mockSessions: numberOrUndefined(formData.get("mockSessions")),
    applications: numberOrUndefined(formData.get("applications")),
    deliverables: textOrNull(formData.get("deliverables")),
    evidenceLinks: textOrNull(formData.get("evidenceLinks")),
    weeklyWin: textOrNull(formData.get("weeklyWin")),
    blockerAdjustment: textOrNull(formData.get("blockerAdjustment")),
  };

  try {
    await upsertWeeklyProgress(weekNumber, input);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Failed to save progress." };
  }

  revalidatePath(`/week/${weekNumber}`);
  revalidatePath("/dashboard");
  revalidatePath("/weeks");
  return { success: true };
}

export async function toggleOutcome(weekNumber: number, outcomeIndex: number, isCompleted: boolean): Promise<void> {
  await requireSession();
  await setOutcomeCompletion(weekNumber, outcomeIndex, isCompleted);
  revalidatePath(`/week/${weekNumber}`);
  revalidatePath("/dashboard");
  revalidatePath("/weeks");
}
