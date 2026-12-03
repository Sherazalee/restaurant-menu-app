import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function getCurrentSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}

export async function requireAdmin() {
  const session = await getCurrentSession();

  if (!session) {
    return {
      session: null,
      error: NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      ),
    };
  }

  if (session.user.role !== "admin") {
    return {
      session: null,
      error: NextResponse.json(
        { error: "Access denied. Administrator only." },
        { status: 403 }
      ),
    };
  }

  return {
    session,
    error: null,
  };
}

export async function requireCustomer() {
  const session = await getCurrentSession();

  if (!session) {
    return {
      session: null,
      error: NextResponse.json(
        { error: "Please sign in first." },
        { status: 401 }
      ),
    };
  }

  if (session.user.role !== "user") {
    return {
      session: null,
      error: NextResponse.json(
        { error: "Customer account required." },
        { status: 403 }
      ),
    };
  }

  return {
    session,
    error: null,
  };
}