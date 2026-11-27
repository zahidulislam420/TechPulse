"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";

export default function AllProducts({ products = [] }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter((product) =>
    `${product?.name || ""} ${product?.brand || ""}`.toLowerCase().includes(query.trim().toLowerCase())
  ), [products, query]);

  return (
    <section className="section-block" id="products">
      <div className="section-heading products-heading">
        <div><p className="eyebrow">THE CATALOG</p><h2>Explore products</h2><p>Find the right tech at the right price.</p></div>
        <label className="search-box"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products or brands" aria-label="Search products" /></label>
      </div>
      {filtered.length ? <div className="product-grid">{filtered.map((product, index) => <ProductCard key={product?._id || product?.slug || index} product={product} />)}</div> : (
        <div className="empty-state"><span>⌕</span><h3>{products.length ? "No matching products" : "The catalog is getting ready"}</h3><p>{products.length ? "Try another product name or brand." : "Product listings will appear here as soon as they are available."}</p></div>
      )}
    </section>
  );
}
