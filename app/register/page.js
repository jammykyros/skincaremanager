"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./register.module.css"; // ✅ CSS module

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");
    setErr("");

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    if (!res.ok) return setErr(data.message);

    setMsg("Account created successfully! Redirecting to Login...");
    setTimeout(() => router.push("/login"), 1000);
  }

  return (
    <div className={styles.center}>
      <div className={styles.card}>
        <h1>Register</h1>

        {msg && <p className={styles.success}>{msg}</p>}
        {err && <p className={styles.error}>{err}</p>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label>Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className={`${styles.btn} ${styles.btnGreen}`}>
            Create Account
          </button>
        </form>

        {/* ✅ Added "Already have an account?" */}
        <p className={styles.altText}>
          Already have an account?{" "}
          <a href="/login" className={styles.link}>
            Login
          </a>
        </p>
      </div>
    </div>
  );
}