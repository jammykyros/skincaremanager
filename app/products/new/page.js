"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import RequireAuth from "@/app/components/RequireAuth";
import styles from "./newproduct.module.css"; // ✅ CSS module

export default function NewProductPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    brand: "",
    category: "",
    actives: "",
    notes: "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Create failed");
      router.push(`/products/${data.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <RequireAuth>
      <div className={styles.page}>
        <div className={styles.card}>
          <h1 className={styles.title}>Add Product</h1>

          <form onSubmit={onSubmit} className={styles.form}>
            <input
              name="name"
              placeholder="Product name"
              value={form.name}
              onChange={onChange}
              required
            />
            <input
              name="brand"
              placeholder="Brand"
              value={form.brand}
              onChange={onChange}
            />
            <input
              name="category"
              placeholder="Category (cleanser, serum…)"
              value={form.category}
              onChange={onChange}
            />
            <input
              name="actives"
              placeholder="Active Ingredients" 
              value={form.actives}
              onChange={onChange}
            />
            <textarea
              name="notes"
              placeholder="Description"
              rows={4}
              value={form.notes}
              onChange={onChange}
            />

            <button
              type="submit"
              disabled={saving}
              className={`${styles.btn} ${styles.btnGreen}`}
            >
              {saving ? "Saving..." : "Create"}
            </button>

            {error && <div className={styles.error}>{error}</div>}
          </form>

          {/* Back button */}
          <div className={styles.actions}>
            <Link href="/products" className={`${styles.btn} ${styles.btnGray}`}>
              ← Back to Products
            </Link>
          </div>
        </div>
      </div>
    </RequireAuth>
  );
}