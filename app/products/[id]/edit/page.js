"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./editproduct.module.css"; // ✅ CSS module

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    brand: "",
    category: "",
    actives: "",
    notes: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/products/${id}`);
      const data = await res.json();
      if (res.ok) {
        setForm({
          name: data.name ?? "",
          brand: data.brand ?? "",
          category: data.category ?? "",
          actives: data.actives ?? "",
          notes: data.notes ?? "",
        });
      } else {
        setError(data?.error || "Not found");
      }
      setLoading(false);
    })();
  }, [id]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Update failed");
      router.push(`/products/${id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className={styles.center}><p>Loading...</p></div>;

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Edit Product</h1>
        <form onSubmit={onSubmit} className={styles.form}>
          <input name="name" value={form.name} onChange={onChange} placeholder="Name" required />
          <input name="brand" value={form.brand} onChange={onChange} placeholder="Brand" />
          <input name="category" value={form.category} onChange={onChange} placeholder="Category" />
          <input name="actives" value={form.actives} onChange={onChange} placeholder="Actives" />
          <textarea name="notes" value={form.notes} onChange={onChange} placeholder="Notes" rows={4} />

          <button type="submit" disabled={saving} className={`${styles.btn} ${styles.btnGreen}`}>
            {saving ? "Saving..." : "Save changes"}
          </button>

          {error && <div className={styles.error}>{error}</div>}
        </form>

        <div className={styles.actions}>
          <Link href={`/products/${id}`} className={`${styles.btn} ${styles.btnGray}`}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}