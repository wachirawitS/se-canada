"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { deleteSession } from "@/lib/session";
import { requireSession } from "@/lib/auth/dal";
import { updateSettings } from "@/lib/data/settings";

export async function signOut(): Promise<void> {
  await deleteSession();
  redirect("/unlock");
}

export interface UpdateSettingsState {
  error?: string;
  success?: boolean;
}

export async function updateSettingsAction(
  _prevState: UpdateSettingsState,
  formData: FormData
): Promise<UpdateSettingsState> {
  await requireSession();

  const programStartDate = formData.get("programStartDate");
  const timezone = formData.get("timezone");

  try {
    await updateSettings({
      programStartDate:
        typeof programStartDate === "string" && programStartDate.length > 0 ? programStartDate : null,
      timezone: typeof timezone === "string" && timezone.length > 0 ? timezone : undefined,
    });
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Failed to update settings." };
  }

  revalidatePath("/settings");
  revalidatePath("/dashboard");
  return { success: true };
}
