import { AuthForm } from "@/components/auth/auth-form";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

const errorMessages: Record<string, string> = {
  "missing-config": "Supabase is not configured yet. Add your Supabase URL and anon key to .env.local.",
  "login-required": "Login first to open your dashboard."
};

export default async function LoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await getCurrentUser();
  if (user) {
    redirect("/dashboard");
  }

  const { error } = await searchParams;

  return <AuthForm mode="login" initialError={error ? errorMessages[error] ?? error : undefined} />;
}
