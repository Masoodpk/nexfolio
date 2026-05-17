import { redirect } from "next/navigation";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export async function getCurrentUser() {
  if (!hasSupabaseEnv()) {
    return null;
  }

  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  return user;
}

export async function requireUser() {
  if (!hasSupabaseEnv()) {
    redirect("/login?error=missing-config");
  }

  const user = await getCurrentUser();

  if (!user) {
    redirect("/login?error=login-required");
  }

  return user;
}
