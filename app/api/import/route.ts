import { requireSession } from "@/lib/auth/dal";
import { updateSettings } from "@/lib/data/settings";
import { replaceAllWeeklyProgress, type WeeklyProgress } from "@/lib/data/weekly-progress";
import { replaceAllOutcomeProgress, type OutcomeProgress } from "@/lib/data/outcome-progress";
import { EXPORT_VERSION } from "@/app/api/export/route";

interface ImportPayload {
  version: number;
  settings?: { programStartDate: string | null; timezone: string };
  weeklyProgress: WeeklyProgress[];
  outcomeProgress: OutcomeProgress[];
}

function isValidPayload(value: unknown): value is ImportPayload {
  if (typeof value !== "object" || value === null) return false;
  const payload = value as Record<string, unknown>;
  return (
    typeof payload.version === "number" &&
    Array.isArray(payload.weeklyProgress) &&
    Array.isArray(payload.outcomeProgress)
  );
}

export async function POST(request: Request) {
  try {
    await requireSession();
  } catch {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!isValidPayload(body) || body.version !== EXPORT_VERSION) {
    return Response.json({ error: "Unrecognized export format." }, { status: 400 });
  }

  try {
    if (body.settings) {
      await updateSettings(body.settings);
    }
    await replaceAllWeeklyProgress(body.weeklyProgress);
    await replaceAllOutcomeProgress(body.outcomeProgress);
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Import failed." },
      { status: 500 }
    );
  }

  return Response.json({ ok: true });
}
