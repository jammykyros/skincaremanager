"use client";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import "./home.css"; // ✅ import your CSS file

export default function Home() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div className="center"><p className="loading">Loading…</p></div>;
  }

  if (!session) {
    return (
      <div className="center">
        <div className="card">
          <h1>Welcome 👋</h1>
          <p>Please log in to continue.</p>
          <div className="actions">
            <Link href="/login" className="btn btn-blue">Login</Link>
            <Link href="/register" className="btn btn-green">Register</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="center">
      <div className="card">
        <h1>Hello, {session.user.email}</h1>
        <p className="muted">User ID: {session.user.id}</p>
        <div className="actions">
          <Link href="/products" className="btn btn-indigo">Go to My Products</Link>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="btn btn-red"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}