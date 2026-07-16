import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getSettings } from "@/lib/data/settings";
import { signOut } from "@/app/actions/settings";
import { SettingsForm } from "./settings-form";
import { ImportExport } from "./import-export";

export const metadata: Metadata = {
  title: "Settings — Global Engineer OS",
};

export default async function SettingsPage() {
  const settings = await getSettings();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold">Settings</h1>
        <p className="text-sm text-muted-foreground">Program timing, data export/import, and session.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Program</CardTitle>
          <CardDescription>Used to figure out which week you should be on.</CardDescription>
        </CardHeader>
        <CardContent>
          <SettingsForm settings={settings} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Import / export</CardTitle>
          <CardDescription>Back up or restore your weekly and outcome progress as JSON.</CardDescription>
        </CardHeader>
        <CardContent>
          <ImportExport />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Session</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={signOut}>
            <Button type="submit" variant="outline">
              Sign out
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
