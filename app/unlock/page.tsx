import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UnlockForm } from "./unlock-form";

export const metadata: Metadata = {
  title: "Unlock — Global Engineer OS",
};

export default function UnlockPage() {
  const isConfigured = Boolean(process.env.APP_PASSWORD && process.env.SESSION_SECRET);

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-12">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Global Engineer OS</CardTitle>
          <CardDescription>Enter the application password to continue.</CardDescription>
        </CardHeader>
        <CardContent>
          {isConfigured ? (
            <UnlockForm />
          ) : (
            <p role="alert" className="text-sm text-destructive">
              Server is missing required configuration. Set APP_PASSWORD and SESSION_SECRET, then reload.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
