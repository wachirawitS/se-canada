import Link from "next/link";
import { verifySession } from "@/lib/auth/dal";
import { Button } from "@/components/ui/button";
import { signOut } from "@/app/actions/settings";

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  await verifySession();

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-b">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3">
          <nav className="flex items-center gap-4 text-sm font-medium">
            <Link href="/dashboard" className="hover:text-foreground/70">
              Dashboard
            </Link>
            <Link href="/weeks" className="hover:text-foreground/70">
              Weeks
            </Link>
            <Link href="/settings" className="hover:text-foreground/70">
              Settings
            </Link>
          </nav>
          <form action={signOut}>
            <Button type="submit" variant="outline" size="sm">
              Sign out
            </Button>
          </form>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
    </div>
  );
}
