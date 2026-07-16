"use client";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { updateSettingsAction, type UpdateSettingsState } from "@/app/actions/settings";
import type { AppSettings } from "@/lib/data/settings";

const initialState: UpdateSettingsState = {};

export function SettingsForm({ settings }: { settings: AppSettings }) {
  const [state, formAction, pending] = useActionState(updateSettingsAction, initialState);

  useEffect(() => {
    if (state.success) toast.success("Settings saved.");
    if (state.error) toast.error(state.error);
  }, [state]);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="programStartDate">Program start date</Label>
        <Input
          id="programStartDate"
          name="programStartDate"
          type="date"
          defaultValue={settings.programStartDate ?? ""}
          className="w-fit"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="timezone">Timezone</Label>
        <Input id="timezone" name="timezone" type="text" defaultValue={settings.timezone} className="w-fit" />
      </div>
      <Button type="submit" disabled={pending} className="w-fit">
        {pending ? "Saving…" : "Save settings"}
      </Button>
    </form>
  );
}
