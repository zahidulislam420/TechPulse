import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "../../../components/ProductCard";
import { getCategories, getProducts } from "../../../services/catalog";

export default async function CategoryPage({ params }) {
  const { categorySlug } = await params;
  const [categories, products] = await Promise.all([getCategories(), getProducts(categorySlug)]);
  const category = categories.find((item) => item?.slug === categorySlug);
  if (!category && !products.length) notFound();

  return <main className="inner-page">
    <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>{category?.name || "Category"}</span></div>
    <section className="category-hero"><span className="category-hero-icon">{category?.icon || "✳"}</span><div><p className="eyebrow">SHOP BY CATEGORY</p><h1>{category?.name || categorySlug}</h1><p>{category?.description || "Explore products and compare current prices."}</p></div></section>
    <div className="section-heading category-results-heading"><div><p className="eyebrow">THE COLLECTION</p><h2>Products in this category</h2></div><span className="section-count">{products.length} {products.length === 1 ? "product" : "products"}</span></div>
    {products.length ? <div className="product-grid">{products.map((product, index) => <ProductCard key={product?._id || product?.slug || index} product={product} />)}</div> : <div className="empty-state"><span>✳</span><h3>No products listed yet</h3><p>Check back soon for products in this category.</p></div>}
  </main>;
}
