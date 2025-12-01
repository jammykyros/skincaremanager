"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import RequireAuth from "@/app/components/RequireAuth";
import styles from "./products.module.css"; // ✅ CSS module

export default function ProductsPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/products");
      const data = await res.json();
      setRows(Array.isArray(data) ? data : []);
      setLoading(false);
    })();
  }, []);

  if (loading) return <div className={styles.center}><p>Loading...</p></div>;

  return (
    <RequireAuth>
      <div className={styles.page}>
        <div className={styles.container}>
          <h1 className={styles.title}>My Skincare Products</h1>

          {/* Back to Home + Add Product buttons */}
          <div className={styles.actions}>
            <Link href="/" className={`${styles.btn} ${styles.btnGray}`}>
              ← Back to Home
            </Link>
            <Link href="/products/new" className={`${styles.btn} ${styles.btnGreen}`}>
              + Add Product
            </Link>
          </div>

          {/* Product list */}
          <ul className={styles.list}>
            {rows.map((p) => (
              <li key={p.id} className={styles.card}>
                <h2>{p.name}</h2>
                <p className={styles.detail}>
                  {p.brand ? `— ${p.brand}` : ""} ({p.category || "uncategorized"})
                </p>
                <p className={styles.detail}><strong>Actives:</strong> {p.actives || "-"}</p>
                <p className={styles.detail}><strong>Notes:</strong> {p.notes || "-"}</p>
                <div className={styles.cardActions}>
                  <Link href={`/products/${p.id}`} className={`${styles.btn} ${styles.btnBlue}`}>
                    View
                  </Link>
                  <Link href={`/products/${p.id}/edit`} className={`${styles.btn} ${styles.btnIndigo}`}>
                    Edit
                  </Link>
                </div>
              </li>
            ))}
            {rows.length === 0 && <p className={styles.detail}>No products yet. Add your first one!</p>}
          </ul>
        </div>
      </div>
    </RequireAuth>
  );
}