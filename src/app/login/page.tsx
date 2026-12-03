"use client";

import { useState, type FormEvent } from "react";
import { signIn } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn.email({
        email: email.trim().toLowerCase(),
        password,
        rememberMe,
      });

      if (result.error) {
        setError("Invalid email or password.");
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-[#456052] bg-[#20392d] px-4 py-3 text-[#f5f0e4] placeholder:text-[#9ca99f] outline-none transition focus:border-[#e3a386]";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#162c22] px-5 py-12 text-[#f5f0e4]">

      <div className="w-full max-w-md">

        <div className="mb-8 text-center">

          <Link
            href="/"
            className="text-sm uppercase tracking-[0.3em] text-[#e3a386]"
          >
            Saffron & Stone
          </Link>

          <h1 className="mt-5 font-serif text-4xl">
            Welcome back
          </h1>

          <p className="mt-3 text-sm text-[#b7c2b8]">
            Sign in to your account and enjoy your next meal.
          </p>

        </div>

        <form
          onSubmit={handleLogin}
          className="space-y-5 rounded-2xl border border-[#385044] bg-[#1b3328] p-7 shadow-xl"
        >

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-800 bg-red-950/40 p-3 text-sm text-red-300"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm"
            >
              Email address
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm"
            >
              Password
            </label>

            <div className="relative">

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className={`${inputClass} pr-16`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#e3a386]"
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-sm text-[#b7c2b8]">

            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="accent-[#e3a386]"
            />

            Remember me

          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#e3a386] py-3 font-semibold text-[#162c22] transition hover:bg-[#edb69e] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <p className="text-center text-sm text-[#b7c2b8]">

            Don't have an account?{" "}

            <Link
              href="/register"
              className="font-medium text-[#e3a386] hover:underline"
            >
              Create account
            </Link>

          </p>

        </form>

        <div className="mt-6 text-center">

          <Link
            href="/"
            className="text-sm text-[#b7c2b8] hover:text-white"
          >
            Return to restaurant
          </Link>

        </div>

      </div>

    </main>
  );
}