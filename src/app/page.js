import Link from "next/link";
import ProductCard from "../components/ProductCard";
import AllProducts from "../components/AllProducts";
import Marquee from "../components/Marquee";
import { getCategories, getProducts } from "../services/catalog";

export default async function Home() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const fallingProducts = products.filter((product) => product?.trend === "down");

  return <main>
    <Marquee products={products.slice(0, 8)} />
    <section className="hero-wrap">
      <div className="hero-content">
        <span className="hero-kicker"><i /> YOUR NEXT TECH, FOR LESS</span>
        <h1>Good tech.<br /><em>Better prices.</em></h1>
        <p>Follow the prices that matter. Discover products, compare deals, and catch the right moment to buy.</p>
        <div className="hero-actions"><Link href="#products" className="button-primary">Explore products <span>↘</span></Link><span className="hero-note">Prices tracked across trusted stores</span></div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="hero-orb"><span>TP</span></div>
        <div className="float-card float-card-top"><span className="mini-icon">↗</span><div><small>PRICE WATCH</small><strong>Smart shopping starts here</strong></div></div>
        <div className="float-card float-card-bottom"><span className="pulse-dot" /><div><small>LIVE MARKET</small><strong>{products.length || "New"} products tracked</strong></div></div>
      </div>
    </section>

    {categories.length > 0 && <section className="category-strip"><div className="category-strip-inner"><div><p className="eyebrow">BROWSE BY CATEGORY</p><h2>Find your next favorite</h2></div><div className="category-links">{categories.slice(0, 8).map((category, index) => <Link key={category?._id || category?.slug || index} href={`/category/${category?.slug}`}><span>{category?.icon || "✳"}</span>{category?.name}<b>↗</b></Link>)}</div></div></section>}

    <div className="content-wrap">
      {fallingProducts.length > 0 && <section className="section-block deals-section"><div className="section-heading"><div><p className="eyebrow">PRICE DROPS</p><h2>Worth a closer look</h2><p>These products are trending down in price right now.</p></div><span className="section-count">{fallingProducts.length} price drops <b>↘</b></span></div><div className="product-grid">{fallingProducts.slice(0, 5).map((product, index) => <ProductCard key={product?._id || product?.slug || index} product={product} />)}</div></section>}
      <AllProducts products={products} />
    </div>
    <footer className="site-footer"><Link href="/" className="brand-mark"><span className="brand-icon">T</span>tech<span>pulse</span></Link><p>Make every tech purchase a smarter one.</p><span>© {new Date().getFullYear()} TechPulse</span></footer>
  </main>;
}
