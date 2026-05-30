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
    <main className="relative grid min-h-screen overflow-hidden bg-canvas-white font-inter lg:grid-cols-[0.95fr_1.05fr]">
      <section className="flex items-center justify-center px-6 py-12 text-midnight-charcoal">
        <div className="max-w-lg">
          <div className="flex items-center gap-4">
            <Image
              alt="Nexfolio logo"
              className="rounded-xl bg-canvas-white p-2 border border-ash-gray shadow-subtle"
              height={68}
              priority
              src="/nexfolio.png"
              width={68}
            />
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-smoke-gray">Nexfolio</p>
          </div>
          <h1 className="mt-8 text-4xl leading-[0.96] md:text-5xl font-plus-jakarta-sans font-bold tracking-[-1.19px] text-deep-space-charcoal">
            Build a portfolio that feels ready for real opportunities.
          </h1>
          <p className="mt-6 max-w-md text-base leading-8 text-midnight-charcoal">
            Choose a template, add your work, preview every change, and publish a clean portfolio page.
          </p>
        </div>
      </section>

      <section className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md rounded-xl border border-ash-gray bg-canvas-white p-7 shadow-subtle">
          <div>
            <h2 className="text-3xl font-plus-jakarta-sans font-bold tracking-[-0.91px] text-deep-space-charcoal">{isSignup ? "Create your account" : "Welcome back"}</h2>
            <p className="mt-2 leading-6 text-midnight-charcoal">
              {isSignup ? "Create an account to start building your portfolio workspace." : "Login to continue editing your portfolio workspace."}
            </p>
          </div>

          <div className="mt-6 grid gap-3">
            <form action={signInWithGoogleAction}>
              <button className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-ash-gray bg-canvas-white px-4 py-3 font-medium text-midnight-charcoal transition hover:border-smoke-gray hover:bg-hint-of-sky">
                <Chrome size={18} />
                Continue with Google
              </button>
            </form>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-smoke-gray">
              <span className="h-px flex-1 bg-ash-gray" />
              email
              <span className="h-px flex-1 bg-ash-gray" />
            </div>
          </div>

          <form action={formAction} className="mt-5 grid gap-4">
            <label className="grid gap-2">
              <span className="text-sm font-medium text-midnight-charcoal">Email</span>
              <input
                className="rounded-lg border border-ash-gray bg-canvas-white px-4 py-3 outline-none placeholder:text-smoke-gray focus:border-deep-violet transition-colors"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-midnight-charcoal">Password</span>
              <input
                className="rounded-lg border border-ash-gray bg-canvas-white px-4 py-3 outline-none placeholder:text-smoke-gray focus:border-deep-violet transition-colors"
                type="password"
                name="password"
                placeholder="Minimum 8 characters"
                minLength={8}
                required
              />
            </label>

            {state.error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{state.error}</p> : null}
            {state.message ? <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">{state.message}</p> : null}

            <button className="inline-flex items-center justify-center gap-2 w-fit rounded-lg bg-dark-onyx text-canvas-white px-6 py-3 font-medium shadow-sm hover:opacity-90 transition-opacity disabled:opacity-60" disabled={isPending}>
              <Mail size={18} />
              {isPending ? "Please wait..." : isSignup ? "Create account" : "Login"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-midnight-charcoal">
            {isSignup ? "Already have an account?" : "New to Nexfolio?"}{" "}
            <Link className="font-semibold text-deep-violet hover:underline" href={isSignup ? "/login" : "/signup"}>
              {isSignup ? "Login" : "Create account"}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
