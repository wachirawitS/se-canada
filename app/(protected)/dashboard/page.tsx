import Link from "next/link";
import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { getSettings } from "@/lib/data/settings";
import { getAllWeeklyProgress } from "@/lib/data/weekly-progress";
import { getAllOutcomeProgress } from "@/lib/data/outcome-progress";
import { weeksContent } from "@/lib/weeks-content";
import { getCurrentWeekNumber } from "@/lib/program";

export const metadata: Metadata = {
  title: "Dashboard — Global Engineer OS",
};

export default async function DashboardPage() {
  const [settings, weeklyProgress, outcomeProgress] = await Promise.all([
    getSettings(),
    getAllWeeklyProgress(),
    getAllOutcomeProgress(),
  ]);

  const completedOutcomes = outcomeProgress.filter((o) => o.isCompleted).length;
  const totalOutcomes = weeksContent.length * 3;
  const overallPercent = Math.round((completedOutcomes / totalOutcomes) * 100);

  const fullyCompletedWeeks = new Set<number>();
  const completedByWeek = new Map<number, number>();
  for (const outcome of outcomeProgress) {
    if (!outcome.isCompleted) continue;
    completedByWeek.set(outcome.weekNumber, (completedByWeek.get(outcome.weekNumber) ?? 0) + 1);
  }
  for (const [week, count] of completedByWeek) {
    if (count >= 3) fullyCompletedWeeks.add(week);
  }

  const totals = weeklyProgress.reduce(
    (acc, week) => ({
      listeningMinutes: acc.listeningMinutes + week.listeningMinutes,
      speakingMinutes: acc.speakingMinutes + week.speakingMinutes,
      codingProblems: acc.codingProblems + week.codingProblems,
      mockSessions: acc.mockSessions + week.mockSessions,
      applications: acc.applications + week.applications,
    }),
    { listeningMinutes: 0, speakingMinutes: 0, codingProblems: 0, mockSessions: 0, applications: 0 }
  );

  const currentWeek = getCurrentWeekNumber(settings.programStartDate);
  const currentWeekContent = currentWeek ? weeksContent[currentWeek - 1] : null;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Your 52-week Global Engineer OS progress at a glance.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Overall progress</CardTitle>
          <CardDescription>
            {fullyCompletedWeeks.size} of {weeksContent.length} weeks fully complete · {completedOutcomes} of{" "}
            {totalOutcomes} outcomes done
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={overallPercent} />
          <p className="mt-2 text-sm text-muted-foreground">{overallPercent}%</p>
        </CardContent>
      </Card>

      {currentWeek && currentWeekContent && (
        <Card>
          <CardHeader>
            <CardTitle>Continue: Week {currentWeek}</CardTitle>
            <CardDescription>{currentWeekContent.title}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button render={<Link href={`/week/${currentWeek}`} />} nativeButton={false} size="sm">
              Open week {currentWeek}
            </Button>
          </CardContent>
        </Card>
      )}

      {!settings.programStartDate && (
        <Card>
          <CardHeader>
            <CardTitle>Set your program start date</CardTitle>
            <CardDescription>
              Add a start date in Settings to see which week you should be on.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button render={<Link href="/settings" />} nativeButton={false} size="sm" variant="outline">
              Go to settings
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard label="Listening" value={`${totals.listeningMinutes}m`} />
        <StatCard label="Speaking" value={`${totals.speakingMinutes}m`} />
        <StatCard label="Coding problems" value={totals.codingProblems} />
        <StatCard label="Mock sessions" value={totals.mockSessions} />
        <StatCard label="Applications" value={totals.applications} />
      </div>

      <Button render={<Link href="/weeks" />} nativeButton={false} variant="outline" className="w-fit">
        View all 52 weeks
      </Button>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <Card size="sm">
      <CardContent>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-heading text-xl font-semibold">{value}</p>
      </CardContent>
    </Card>
  );
}
