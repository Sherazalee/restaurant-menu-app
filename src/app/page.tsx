"use client";

import Image from "next/image";
import Link from "next/link";
import Menu from "./menu";
import { useSession, signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const user = session?.user;

  async function handleLogout() {
    setLoggingOut(true);
    setLogoutError("");

    try {
      const result = await signOut();

      if (result.error) {
        setLogoutError("Unable to sign out. Please try again.");
        return;
      }

      router.replace("/");
      router.refresh();
    } catch {
      setLogoutError("Unable to sign out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <>
      <header className="site-header">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-3">

          <Link
            className="wordmark"
            href="/"
            aria-label="Saffron & Stone home"
          >
            <span className="brand-mark" aria-hidden="true">
              ✳
            </span>
            Saffron &amp; Stone
          </Link>

          <nav
            aria-label="Main navigation"
            className="flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <a className="header-link" href="#menu">
              The Menu <span aria-hidden="true">↗</span>
            </a>

            {isPending ? (
              <span className="text-sm opacity-60">
                Loading...
              </span>
            ) : user ? (
              <>
                {user.role === "admin" ? (
                  <Link
                    href="/admin"
                    className="header-link"
                  >
                    Dashboard
                  </Link>
                ) : (
                  <span className="text-sm font-medium text-[#172d22]">
                    Hi, {user.name.split(" ")[0]}
                  </span>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="rounded-md border border-[#172d22] px-4 py-2 text-sm font-semibold text-[#172d22] transition hover:bg-[#172d22] hover:text-[#f5f0e4] disabled:opacity-50"
                >
                  {loggingOut ? "Signing out..." : "Logout"}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="header-link"
                >
                  Sign in
                </Link>

                <Link
                  href="/register"
                  className="rounded-md bg-[#e3a386] px-4 py-2 text-sm font-semibold text-[#172d22] transition hover:bg-[#edb69e]"
                >
                  Register
                </Link>
              </>
            )}
          </nav>

          {logoutError && (
            <p
              role="alert"
              className="w-full text-sm text-red-700"
            >
              {logoutError}
            </p>
          )}

        </div>
      </header>

      <main>
        <section
          className="hero"
          aria-labelledby="hero-title"
        >
          <div className="shell hero-grid">

            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">
                Seasonal kitchen
              </p>

              <h1 id="hero-title">
                Saffron <em>&amp;</em><br /> Stone
              </h1>

              <p className="hero-description">
                A table inspired by the seasons, the warmth
                of spice, and the pleasure of sharing a good meal.
              </p>

              <a
                className="button button-hero"
                href="#menu"
              >
                Explore the menu{" "}
                <span aria-hidden="true">↓</span>
              </a>
            </div>

            <div className="hero-photo">
              <Image
                src="/saffron-table.webp"
                alt="Roasted carrots and fresh herbs on handmade ceramic at a warmly lit table"
                fill
                preload
                sizes="(max-width: 720px) 92vw, (max-width: 1220px) 52vw, 620px"
              />
            </div>

          </div>
        </section>

        <Menu />
      </main>

      <footer className="site-footer">
        <div className="shell flex flex-wrap items-center justify-between gap-4">

          <Link href="/" className="wordmark">
            <span
              className="brand-mark"
              aria-hidden="true"
            >
              ✳
            </span>
            Saffron &amp; Stone
          </Link>

          <a className="header-link" href="#menu">
            Back to menu{" "}
            <span aria-hidden="true">↑</span>
          </a>

        </div>
      </footer>
    </>
  );
}