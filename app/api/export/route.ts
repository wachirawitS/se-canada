import { requireSession } from "@/lib/auth/dal";
import { getSettings } from "@/lib/data/settings";
import { getAllWeeklyProgress } from "@/lib/data/weekly-progress";
import { getAllOutcomeProgress } from "@/lib/data/outcome-progress";

export const EXPORT_VERSION = 1;

export async function GET() {
  try {
    await requireSession();
  } catch {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const [settings, weeklyProgress, outcomeProgress] = await Promise.all([
    getSettings(),
    getAllWeeklyProgress(),
    getAllOutcomeProgress(),
  ]);

  const payload = {
    version: EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    settings,
    weeklyProgress,
    outcomeProgress,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": 'attachment; filename="global-engineer-os-export.json"',
    },
  });
}
