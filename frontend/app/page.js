"use client";

import { useEffect, useState } from "react";

// Base URL of the FastAPI backend. Override with NEXT_PUBLIC_API_URL if needed.
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const EMPTY_FORM = { name: "", origin: "", price: "" };

export default function Home() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // ---- Data loading -------------------------------------------------------
  async function loadProducts() {
    try {
      const res = await fetch(`${API_URL}/products`);
      if (!res.ok) throw new Error("Failed to load products");
      setProducts(await res.json());
      setError("");
    } catch (err) {
      setError(err.message + " — is the FastAPI backend running?");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  // ---- Form helpers -------------------------------------------------------
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function resetForm() {
    setForm(EMPTY_FORM);
    setEditingId(null);
  }

  function startEdit(product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      origin: product.origin,
      price: String(product.price),
    });
  }

  // ---- Create / Update ----------------------------------------------------
  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      origin: form.origin.trim(),
      price: parseFloat(form.price),
    };

    if (!payload.name || !payload.origin || Number.isNaN(payload.price)) {
      setError("Please fill in name, origin and a valid price.");
      return;
    }

    const isEditing = editingId !== null;
    const url = isEditing
      ? `${API_URL}/products/${editingId}`
      : `${API_URL}/products`;

    try {
      const res = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Save failed");
      resetForm();
      await loadProducts();
    } catch (err) {
      setError(err.message);
    }
  }

  // ---- Delete -------------------------------------------------------------
  async function handleDelete(id) {
    if (!confirm("Delete this product?")) return;
    try {
      const res = await fetch(`${API_URL}/products/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      if (editingId === id) resetForm();
      await loadProducts();
    } catch (err) {
      setError(err.message);
    }
  }

  // ---- Render -------------------------------------------------------------
  return (
    <main className="container">
      <h1>Product CRUD</h1>
      <p className="subtitle">
        Add, view, edit and delete products (FastAPI + Next.js)
      </p>

      {error && <div className="error">{error}</div>}

      <section className="card">
        <h2 className="form-title">
          {editingId !== null ? "Edit product" : "Add a product"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                placeholder="Mouse"
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="origin">Origin</label>
              <input
                id="origin"
                name="origin"
                placeholder="China"
                value={form.origin}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="price">Price</label>
              <input
                id="price"
                name="price"
                type="number"
                step="0.01"
                min="0"
                placeholder="29.99"
                value={form.price}
                onChange={handleChange}
              />
            </div>
            <div className="actions">
              <button type="submit" className="btn-primary">
                {editingId !== null ? "Update" : "Add"}
              </button>
              {editingId !== null && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </form>
      </section>

      <section className="card">
        <h2 className="form-title">Products</h2>
        {loading ? (
          <p className="empty">Loading…</p>
        ) : products.length === 0 ? (
          <p className="empty">No products yet. Add one above.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Origin</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{p.origin}</td>
                  <td>${Number(p.price).toFixed(2)}</td>
                  <td>
                    <div className="actions">
                      <button
                        className="btn-secondary"
                        onClick={() => startEdit(p)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn-danger"
                        onClick={() => handleDelete(p.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}
