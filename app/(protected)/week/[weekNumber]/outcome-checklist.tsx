"use client";

import { useOptimistic, useTransition } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { toggleOutcome } from "@/app/actions/progress";
import type { WeekOutcome } from "@/lib/weeks-content";
import type { OutcomeProgress } from "@/lib/data/outcome-progress";

interface Props {
  weekNumber: number;
  outcomes: WeekOutcome[];
  progress: OutcomeProgress[];
}

type ToggleAction = { index: number; checked: boolean };

export function OutcomeChecklist({ weekNumber, outcomes, progress }: Props) {
  const completedSet = new Set(progress.filter((p) => p.isCompleted).map((p) => p.outcomeIndex));
  const [optimisticCompleted, setOptimisticCompleted] = useOptimistic(
    completedSet,
    (state: Set<number>, action: ToggleAction) => {
      const next = new Set(state);
      if (action.checked) next.add(action.index);
      else next.delete(action.index);
      return next;
    }
  );
  const [, startTransition] = useTransition();

  function handleChange(index: number, checked: boolean) {
    startTransition(async () => {
      setOptimisticCompleted({ index, checked });
      await toggleOutcome(weekNumber, index, checked);
    });
  }

  return (
    <ul className="flex flex-col gap-3">
      {outcomes.map((outcome, index) => {
        const checked = optimisticCompleted.has(index);
        return (
          <li key={index} className="flex gap-3 rounded-lg border p-3">
            <Checkbox
              checked={checked}
              onCheckedChange={(value) => handleChange(index, value === true)}
              className="mt-0.5"
              aria-label={`Mark "${outcome.name}" as ${checked ? "incomplete" : "complete"}`}
            />
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium">{outcome.name}</p>
              <p className="text-sm text-muted-foreground">{outcome.detail}</p>
              <ul className="list-inside list-disc text-xs text-muted-foreground">
                {outcome.steps.map((step, stepIndex) => (
                  <li key={stepIndex}>{step}</li>
                ))}
              </ul>
              <p className="text-xs italic text-muted-foreground">{outcome.example}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
