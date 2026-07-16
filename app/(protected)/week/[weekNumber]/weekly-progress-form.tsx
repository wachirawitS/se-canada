"use client";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { saveWeeklyProgress, type SaveProgressState } from "@/app/actions/progress";
import type { WeeklyProgress } from "@/lib/data/weekly-progress";

interface Props {
  weekNumber: number;
  progress: WeeklyProgress | null;
}

const initialState: SaveProgressState = {};

export function WeeklyProgressForm({ weekNumber, progress }: Props) {
  const boundAction = saveWeeklyProgress.bind(null, weekNumber);
  const [state, formAction, pending] = useActionState(boundAction, initialState);

  useEffect(() => {
    if (state.success) toast.success("Progress saved.");
    if (state.error) toast.error(state.error);
  }, [state]);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <NumberField id="listeningMinutes" label="Listening (min)" defaultValue={progress?.listeningMinutes} />
        <NumberField id="speakingMinutes" label="Speaking (min)" defaultValue={progress?.speakingMinutes} />
        <NumberField id="codingProblems" label="Coding problems" defaultValue={progress?.codingProblems} />
        <NumberField id="mockSessions" label="Mock sessions" defaultValue={progress?.mockSessions} />
        <NumberField id="applications" label="Applications" defaultValue={progress?.applications} />
      </div>

      <TextField id="deliverables" label="Deliverables" defaultValue={progress?.deliverables ?? ""} />
      <TextField id="evidenceLinks" label="Evidence links" defaultValue={progress?.evidenceLinks ?? ""} />
      <TextField id="weeklyWin" label="Weekly win" defaultValue={progress?.weeklyWin ?? ""} />
      <TextField
        id="blockerAdjustment"
        label="Blocker / adjustment"
        defaultValue={progress?.blockerAdjustment ?? ""}
      />

      <Button type="submit" disabled={pending} className="w-fit">
        {pending ? "Saving…" : "Save progress"}
      </Button>
    </form>
  );
}

function NumberField({ id, label, defaultValue }: { id: string; label: string; defaultValue?: number }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} type="number" min={0} defaultValue={defaultValue ?? 0} />
    </div>
  );
}

function TextField({ id, label, defaultValue }: { id: string; label: string; defaultValue: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Textarea id={id} name={id} defaultValue={defaultValue} rows={2} />
    </div>
  );
}
