import Link from "next/link";
import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllOutcomeProgress } from "@/lib/data/outcome-progress";
import { weeksContent } from "@/lib/weeks-content";

export const metadata: Metadata = {
  title: "Weeks — Global Engineer OS",
};

export default async function WeeksPage() {
  const outcomeProgress = await getAllOutcomeProgress();

  const completedByWeek = new Map<number, number>();
  for (const outcome of outcomeProgress) {
    if (!outcome.isCompleted) continue;
    completedByWeek.set(outcome.weekNumber, (completedByWeek.get(outcome.weekNumber) ?? 0) + 1);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold">All 52 weeks</h1>
        <p className="text-sm text-muted-foreground">Pick a week to see its objective, outcomes, and log progress.</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {weeksContent.map((week, index) => {
          const weekNumber = index + 1;
          const completed = completedByWeek.get(weekNumber) ?? 0;
          return (
            <Link key={weekNumber} href={`/week/${weekNumber}`}>
              <Card className="h-full transition-colors hover:bg-muted/50">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between gap-2">
                    <span>Week {weekNumber}</span>
                    <span className="text-xs font-normal text-muted-foreground">{completed}/3</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{week.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{week.subtitle}</p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
