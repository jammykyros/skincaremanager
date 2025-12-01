"use client";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function RequireAuth({ children }) {
  const { data: session, status } = useSession();
  if (status === "loading") return <p>Loading…</p>;
  if (!session) return (
    <div>
      <p>Not logged in.</p>
      <Link href="/login">Go to Login</Link>
    </div>
  );
  return children;
}