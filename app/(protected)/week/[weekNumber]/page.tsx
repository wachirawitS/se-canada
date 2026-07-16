import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { weeksContent } from "@/lib/weeks-content";
import { getWeeklyProgress } from "@/lib/data/weekly-progress";
import { getOutcomeProgressForWeek } from "@/lib/data/outcome-progress";
import { OutcomeChecklist } from "./outcome-checklist";
import { WeeklyProgressForm } from "./weekly-progress-form";

interface Props {
  params: Promise<{ weekNumber: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { weekNumber } = await params;
  const week = weeksContent[Number(weekNumber) - 1];
  return { title: week ? `Week ${weekNumber} — ${week.title}` : "Week not found" };
}

export default async function WeekDetailPage({ params }: Props) {
  const { weekNumber: weekNumberParam } = await params;
  const weekNumber = Number(weekNumberParam);

  if (!Number.isInteger(weekNumber) || weekNumber < 1 || weekNumber > weeksContent.length) {
    notFound();
  }

  const week = weeksContent[weekNumber - 1];
  const [progress, outcomeProgress] = await Promise.all([
    getWeeklyProgress(weekNumber),
    getOutcomeProgressForWeek(weekNumber),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <Button
        render={<Link href="/weeks" />}
        nativeButton={false}
        variant="ghost"
        size="sm"
        className="w-fit"
      >
        <ArrowLeft />
        Back to weeks
      </Button>

      <div>
        <p className="text-sm text-muted-foreground">
          Week {weekNumber} of {weeksContent.length}
        </p>
        <h1 className="font-heading text-2xl font-semibold">{week.title}</h1>
        <p className="text-muted-foreground">{week.subtitle}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Objective</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <p className="text-sm">{week.objective}</p>
          <p className="text-sm text-muted-foreground">{week.why}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Modes</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="normal">
            <TabsList>
              <TabsTrigger value="min">Min</TabsTrigger>
              <TabsTrigger value="normal">Normal</TabsTrigger>
              <TabsTrigger value="deep">Deep</TabsTrigger>
            </TabsList>
            <TabsContent value="min" className="pt-2">
              {week.modes.min}
            </TabsContent>
            <TabsContent value="normal" className="pt-2">
              {week.modes.normal}
            </TabsContent>
            <TabsContent value="deep" className="pt-2">
              {week.modes.deep}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Outcomes</CardTitle>
        </CardHeader>
        <CardContent>
          <OutcomeChecklist weekNumber={weekNumber} outcomes={week.outcomes} progress={outcomeProgress} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Common mistakes</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-inside list-disc text-sm text-muted-foreground">
            {week.mistakes.map((mistake, i) => (
              <li key={i}>{mistake}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Success looks like</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-inside list-disc text-sm text-muted-foreground">
            {week.success.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Coach prompt</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground italic">{week.prompt}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Log this week&apos;s progress</CardTitle>
        </CardHeader>
        <CardContent>
          <WeeklyProgressForm weekNumber={weekNumber} progress={progress} />
        </CardContent>
      </Card>
    </div>
  );
}
