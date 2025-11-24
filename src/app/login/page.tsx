"use client";

import axios from "axios";
import Link from "next/link";
import { FormEvent, useState } from "react";

import { authHint, authInput, authLabel } from "@/components/auth/formStyles";
import { Button } from "@/components/ui/button";
import { useLogin } from "@/hooks/useLogin";

type LoginErrorResponse = {
  message?: string;
  error?: string;
  errors?: {
    identifier?: string | string[];
    email?: string | string[];
    password?: string | string[];
    [key: string]: string | string[] | undefined;
  };
};

const pickMessage = (value?: string | string[]): string | undefined => {
  if (!value) {
    return undefined;
  }

  return Array.isArray(value) ? value[0] : value;
};

const getLoginErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError<LoginErrorResponse>(error)) {
    const { response } = error;
    const data = response?.data;
    const fieldErrors = data?.errors;

    const identifierError =
      pickMessage(fieldErrors?.identifier) ?? pickMessage(fieldErrors?.email);
    if (identifierError) {
      return identifierError;
    }

    const passwordError = pickMessage(fieldErrors?.password);
    if (passwordError) {
      return passwordError;
    }

    if (data?.message) {
      return data.message;
    }

    if (data?.error) {
      return data.error;
    }

    if (response?.status === 401) {
      return "Email or password is incorrect.";
    }

    if (response?.status === 404) {
      return "Email is incorrect.";
    }
  }

  return "Unable to log in. Please try again.";
};

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const { mutateAsync: login, isPending } = useLogin();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (!identifier || !password) {
      setFormError("Please enter both your email and password.");
      return;
    }

    try {
      await login({ identifier, password });
    } catch (error) {
      setFormError(getLoginErrorMessage(error));
    }
  };

  return (
    <div className="min-h-screen bg-[#F3E9FE] text-[#2D2A32]">
      <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-8 px-4 py-8 sm:px-6 lg:py-16">
        <section className="flex w-full justify-center">
          <div className="w-full max-w-xl rounded-[32px] border border-white/70 bg-white/95 p-6 shadow-[0px_35px_120px_rgba(45,42,50,0.12)] backdrop-blur sm:p-8">
            <div className="space-y-3 text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#7C718A]">
                Existing partner
              </p>
              <h2 className="text-3xl font-semibold text-[#2D2A32]">
                Welcome back to your command center
              </h2>
              <p className="text-base text-[#5F5870]">
                Monitor KPIs, assign follow-ups, and unlock loyalty journeys in
                one secure workspace.
              </p>
            </div>

            <form className="mt-8 space-y-6" onSubmit={handleSubmit} noValidate>
              <div className="space-y-2">
                <label className={authLabel} htmlFor="login-email">
                  Work email
                </label>
                <input
                  className={authInput}
                  id="login-email"
                  name="identifier"
                  placeholder="principal@namans-tvs.com"
                  type="email"
                  autoComplete="email"
                  value={identifier}
                  onChange={(event) => setIdentifier(event.target.value)}
                  required
                />
                <p className={authHint}>Use the email you registered with TVS.</p>
              </div>

              <div className="space-y-2">
                <label className={authLabel} htmlFor="login-password">
                  Password
                </label>
                <div className="relative">
                  <input
                    className="h-12 w-full rounded-2xl border border-[#E7D8FF] bg-white px-4 pr-12 text-base text-[#2D2A32] shadow-[0px_12px_35px_rgba(157,78,221,0.08)] placeholder:text-[#B6B0C4] transition-colors focus:border-[#9D4EDD] focus:ring-2 focus:ring-[#C09BFF]/50"
                    id="login-password"
                    name="password"
                    placeholder="Enter your password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                  />
                  <button
                    className="absolute inset-y-0 right-3 flex items-center text-[#7C718A] transition hover:text-[#4D4658]"
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg
                        className="size-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="m3 3 18 18"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9.88 5.53A9.55 9.55 0 0 1 12 5c5 0 9 4 10 7-1.03 3.09-4.42 6.5-8.5 6.95"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M6.1 6.1C4.08 7.56 2.53 9.47 2 12c1 3 5 7 10 7 1.35 0 2.63-.25 3.8-.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9.88 9.88a3 3 0 0 0 4.24 4.24"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="size-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
                <p className={authHint}>
                  Passwords are case sensitive and must be at least 8 characters.
                </p>
              </div>

              <div className="flex flex-col gap-4 text-sm text-[#4D4658] sm:flex-row sm:items-center sm:justify-between">
                <label className="inline-flex items-center gap-3">
                  <input
                    className="size-4 rounded-md border border-[#C9B3F5] accent-[#9D4EDD]"
                    type="checkbox"
                  />
                  Keep me signed in on this device
                </label>
                <Link
                  href="#"
                  className="font-semibold text-[#7B2CBF] transition-colors hover:text-[#5F1E94]"
                >
                  Forgot password?
                </Link>
              </div>

              {formError ? (
                <p className="text-sm font-medium text-red-600" role="alert" aria-live="polite">
                  {formError}
                </p>
              ) : null}

              <Button
                className="h-12 w-full rounded-2xl bg-[#9D4EDD] text-base font-semibold shadow-[0px_20px_60px_rgba(157,78,221,0.35)] transition hover:bg-[#8A3AD5]"
                type="submit"
                disabled={isPending}
              >
                {isPending ? "Logging in..." : "Log in"}
              </Button>

              <div className="rounded-2xl border border-dashed border-[#E7D8FF] bg-[#F9F6FF] px-4 py-3 text-sm text-[#4D4658]">
                <p className="font-semibold text-[#2D2A32]">
                  Need priority access?
                </p>
                <p>
                  Dealer principals can request concierge onboarding for their
                  team directly via their TVS relationship manager.
                </p>
              </div>
            </form>

            <p className="mt-6 text-center text-sm text-[#4D4658]">
              New to Namans TVS?{" "}
              <Link
                href=""
                className="font-semibold text-[#7B2CBF] transition-colors hover:text-[#5F1E94]"
              >
                Create an account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}


