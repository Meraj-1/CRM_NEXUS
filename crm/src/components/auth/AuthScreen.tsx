"use client";

import { FormEvent, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { useCRM } from "@/context/CRMContext";

export function AuthScreen() {
  const { login, register, authError } = useCRM();
  const [isRegistering, setIsRegistering] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [currency, setCurrency] = useState("INR");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      if (isRegistering) {
        await register({ name, email, password, organizationName, currency });
      } else {
        await login(email, password);
      }
    } catch {
      // The provider keeps and displays the server error.
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fafafa] px-4 py-10 text-foreground dark:bg-[#101010] sm:px-6">
      <div className="w-full max-w-[420px]">
        <header className="mb-9 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-bold text-white">
            N
          </div>
          <p className="text-sm font-semibold tracking-tight">Nexus CRM</p>
        </header>

        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-9">
          <div className="mb-7">
            <h1 className="text-2xl font-semibold tracking-tight">
              {isRegistering ? "Create your account" : "Welcome back"}
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              {isRegistering
                ? "Set up your account and CRM workspace."
                : "Sign in to continue to your workspace."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isRegistering && (
              <>
                <label htmlFor="auth-name" className="block text-sm font-medium">
                  Full name
                  <input
                    id="auth-name"
                    required
                    minLength={2}
                    value={name}
                    onChange={event => setName(event.target.value)}
                    className="mt-2 w-full rounded-lg border border-border bg-background px-3.5 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                    autoComplete="name"
                  />
                </label>
                <label htmlFor="auth-organization" className="block text-sm font-medium">
                  Workspace name
                  <input
                    id="auth-organization"
                    required
                    minLength={2}
                    value={organizationName}
                    onChange={event => setOrganizationName(event.target.value)}
                    className="mt-2 w-full rounded-lg border border-border bg-background px-3.5 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                    autoComplete="organization"
                  />
                </label>
              </>
            )}
            <label htmlFor="auth-email" className="block text-sm font-medium">
              Email
              <input
                id="auth-email"
                required
                type="email"
                value={email}
                onChange={event => setEmail(event.target.value)}
                className="mt-2 w-full rounded-lg border border-border bg-background px-3.5 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
              />
            </label>
            <label htmlFor="auth-password" className="block text-sm font-medium">
              <span className="flex items-center justify-between">
                <span>Password</span>
                {isRegistering && <span className="text-xs font-normal text-slate-500">At least 12 characters</span>}
              </span>
              <input
                id="auth-password"
                required
                minLength={isRegistering ? 12 : undefined}
                type="password"
                value={password}
                onChange={event => setPassword(event.target.value)}
                className="mt-2 w-full rounded-lg border border-border bg-background px-3.5 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                autoComplete={isRegistering ? "new-password" : "current-password"}
              />
            </label>
            {isRegistering && (
              <label htmlFor="auth-currency" className="block text-sm font-medium">
                Workspace currency
                <select
                  id="auth-currency"
                  value={currency}
                  onChange={event => setCurrency(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-border bg-background px-3.5 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                >
                  <option value="INR">INR - Indian Rupee</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                </select>
              </label>
            )}

            {authError && (
              <p
                role="alert"
                className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-3 text-sm text-rose-700 dark:text-rose-300"
              >
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting && <LoaderCircle className="h-4 w-4 animate-spin" />}
              {isSubmitting ? "Please wait..." : isRegistering ? "Create account" : "Sign in"}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            {isRegistering ? "Already have an account?" : "New to Nexus CRM?"}{" "}
            <button
              type="button"
              onClick={() => setIsRegistering(value => !value)}
              className="font-semibold text-primary hover:underline"
            >
              {isRegistering ? "Sign in" : "Create an account"}
            </button>
          </div>
        </section>

        <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
          Secure access to your sales workspace
        </p>
      </div>
    </main>
  );
}