"use client";

import { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import styles from "./login.module.css"; // ✅ CSS Module

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl,
    });

    if (res.error) {
      const errorMessages = {
        "Invalid credentials": "Invalid email or password",
        "Email and password are required": "Please enter both email and password",
        "CredentialsSignin": "Invalid email or password",
      };
      setErrorMsg(errorMessages[res.error] || "An error occurred during login");
    } else {
      router.push(callbackUrl);
    }
  }

  return (
    <div className={styles.center}>
      <div className={styles.card}>
        <h1>Login</h1>

        {errorMsg && <p className={styles.error}>{errorMsg}</p>}

        <form onSubmit={handleSubmit} className={styles.form}>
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

        <button type="submit" className={`${styles.btn} ${styles.btnBlue}`}>
            Login
          </button>
        </form>

        <p>
          Don’t have an account?{" "}
          <Link href="/register" className={styles.link}>
            Go to Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className={styles.center}><p>Loading...</p></div>}>
      <LoginForm />
    </Suspense>
  );
}