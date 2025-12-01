"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./productdetail.module.css"; // ✅ CSS module

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/products/${id}`);
      if (res.ok) {
        const data = await res.json();
        setProduct(data);
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data?.message || "Not found");
      }
      setLoading(false);
    })();
  }, [id]);

  async function onDelete() {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    setDeleting(true);
    setError("");
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || data?.message || "Delete failed");
      router.push("/products");
    } catch (e) {
      setError(e.message);
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <div className={styles.center}><p>Loading...</p></div>;
  if (!product) return <div className={styles.center}><p>{error || "Not found."}</p></div>;

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>{product.name}</h1>
        <p><strong>Brand:</strong> {product.brand || "-"}</p>
        <p><strong>Category:</strong> {product.category || "-"}</p>
        <p><strong>Actives:</strong> {product.actives || "-"}</p>
        <p><strong>Notes:</strong> {product.notes || "-"}</p>

        <div className={styles.actions}>
          <Link href={`/products/${id}/edit`} className={`${styles.btn} ${styles.btnBlue}`}>
            Edit
          </Link>
          <button
            onClick={onDelete}
            disabled={deleting}
            className={`${styles.btn} ${styles.btnRed}`}
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
          <Link href="/products" className={`${styles.btn} ${styles.btnGray}`}>
            ← Back
          </Link>
        </div>

        {error && <div className={styles.error}>{error}</div>}
      </div>
    </div>
  );
}