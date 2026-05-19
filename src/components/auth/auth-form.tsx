"use client";

import { Chrome, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useActionState } from "react";
import { loginAction, signInWithGoogleAction, signUpAction, type AuthState } from "@/app/auth/actions";

export function AuthForm({ mode, initialError }: { mode: "login" | "signup"; initialError?: string }) {
  const isSignup = mode === "signup";
  const action = isSignup ? signUpAction : loginAction;
  const [state, formAction, isPending] = useActionState<AuthState, FormData>(action, initialError ? { error: initialError } : {});

  return (
    <main className="grid min-h-screen lg:grid-cols-[0.9fr_1.1fr]">
      <section className="flex items-center justify-center bg-ink px-6 py-12 text-white">
        <div className="max-w-lg">
          <div className="flex items-center gap-4">
            <Image
              alt="Nexfolio logo"
              className="rounded-2xl bg-white p-2"
              height={68}
              priority
              src="/nexfolio.png"
              width={68}
            />
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-mint">Nexfolio</p>
          </div>
          <h1 className="mt-5 text-5xl font-semibold leading-tight">
            Build a portfolio that feels ready for real opportunities.
          </h1>
          <p className="mt-5 text-lg leading-8 text-white/68">
            Choose a template, add your work, preview every change, and publish a clean portfolio page.
          </p>
        </div>
      </section>

      <section className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md rounded bg-white p-7 shadow-soft">
          <div>
            <h2 className="text-2xl font-semibold text-ink">{isSignup ? "Create your account" : "Welcome back"}</h2>
            <p className="mt-2 leading-6 text-ink/60">
              {isSignup ? "Create an account to start building your portfolio workspace." : "Login to continue editing your portfolio workspace."}
            </p>
          </div>

          <div className="mt-6 grid gap-3">
            <form action={signInWithGoogleAction}>
              <button className="inline-flex w-full items-center justify-center gap-2 rounded border border-ink/15 px-4 py-3 font-semibold text-ink">
                <Chrome size={18} />
                Continue with Google
              </button>
            </form>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-ink/35">
              <span className="h-px flex-1 bg-ink/10" />
              email
              <span className="h-px flex-1 bg-ink/10" />
            </div>
          </div>

          <form action={formAction} className="mt-5 grid gap-4">
            <label className="grid gap-2">
              <span className="text-sm font-semibold text-ink/70">Email</span>
              <input
                className="rounded border border-ink/15 px-3 py-3 outline-none focus:border-clay"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-semibold text-ink/70">Password</span>
              <input
                className="rounded border border-ink/15 px-3 py-3 outline-none focus:border-clay"
                type="password"
                name="password"
                placeholder="Minimum 8 characters"
                minLength={8}
                required
              />
            </label>

            {state.error ? <p className="rounded bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{state.error}</p> : null}
            {state.message ? <p className="rounded bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">{state.message}</p> : null}

            <button className="inline-flex items-center justify-center gap-2 rounded bg-ink px-4 py-3 font-semibold text-white disabled:opacity-60" disabled={isPending}>
              <Mail size={18} />
              {isPending ? "Please wait..." : isSignup ? "Create account" : "Login"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-ink/60">
            {isSignup ? "Already have an account?" : "New to Nexfolio?"}{" "}
            <Link className="font-semibold text-clay" href={isSignup ? "/login" : "/signup"}>
              {isSignup ? "Login" : "Create account"}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
