import { Button, Input, Label } from "@repo/ui";
import { signIn } from "@/actions/auth/sign-in";
import { PageHeader } from "@/components/site/PageHeader";

interface LoginPageProps {
  searchParams: Promise<{ error?: string; redirectTo?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error, redirectTo } = await searchParams;
  return (
    <main className="min-h-screen bg-muted/30">
      <PageHeader
        eyebrow="Secure access"
        title="Staff login"
        description="Admin and staff users will authenticate with Supabase Auth before accessing protected shop tools."
      />
      <div className="mx-auto max-w-md px-4 py-6 sm:px-6 lg:px-8">
        <form action={signIn} className="rounded-lg border border-border bg-card p-6 shadow-sm">
          <input type="hidden" name="redirectTo" value={redirectTo ?? "/admin/dashboard"} />
          <div className="grid gap-4">
            {error ? (
              <p className="rounded-md border border-destructive/20 bg-destructive/10 px-3 py-2 text-sm" role="alert">
                {error}
              </p>
            ) : null}
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" autoComplete="email" placeholder="owner@example.com" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" autoComplete="current-password" placeholder="••••••••" required />
            </div>
            <Button type="submit" className="w-full">Sign in</Button>
          </div>
        </form>
      </div>
    </main>
  );
}
