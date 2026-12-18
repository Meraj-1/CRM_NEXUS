"use client";

import { FormEvent, useState } from "react";
import { Building2, LoaderCircle, LogIn, UserRoundPlus } from "lucide-react";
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
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6">
      <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center">
        <div className="mb-7 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-white">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-bold">Nexus CRM</p>
            <p className="text-xs text-slate-500">Secure workspace access</p>
          </div>
        </div>

        <section className="rounded-lg border border-border bg-card p-6 shadow-card sm:p-8">
          <h1 className="text-xl font-bold">{isRegistering ? "Create your workspace" : "Sign in to your workspace"}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {isRegistering ? "Your account and organization will be stored in your CRM database." : "Use your account credentials to access your CRM data."}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {isRegistering && (
              <>
                <label className="block text-sm font-medium">
                  Your name
                  <input required minLength={2} value={name} onChange={event => setName(event.target.value)} className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" autoComplete="name" />
                </label>
                <label className="block text-sm font-medium">
                  Organization name
                  <input required minLength={2} value={organizationName} onChange={event => setOrganizationName(event.target.value)} className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" autoComplete="organization" />
                </label>
              </>
            )}
            <label className="block text-sm font-medium">
              Email
              <input required type="email" value={email} onChange={event => setEmail(event.target.value)} className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" autoComplete="email" />
            </label>
            <label className="block text-sm font-medium">
              Password
              <input required minLength={isRegistering ? 12 : 1} type="password" value={password} onChange={event => setPassword(event.target.value)} className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" autoComplete={isRegistering ? "new-password" : "current-password"} />
            </label>
            {isRegistering && (
              <label className="block text-sm font-medium">
                Currency
                <select value={currency} onChange={event => setCurrency(event.target.value)} className="mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary">
                  <option value="INR">INR - Indian Rupee</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                </select>
              </label>
            )}

            {authError && <p role="alert" className="rounded-md border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-700 dark:text-rose-300">{authError}</p>}

            <button disabled={isSubmitting} className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60">
              {isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : isRegistering ? <UserRoundPlus className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
              {isSubmitting ? "Connecting..." : isRegistering ? "Create account" : "Sign in"}
            </button>
          </form>

          <div className="mt-5 border-t border-border pt-4 text-center text-sm text-slate-500">
            {isRegistering ? "Already have an account?" : "New to Nexus CRM?"}{" "}
            <button type="button" onClick={() => setIsRegistering(value => !value)} className="font-semibold text-primary hover:underline">
              {isRegistering ? "Sign in" : "Create workspace"}
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}