import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "../services/catalog";

export default function ProductCard({ product }) {
  const isDown = product?.trend === "down";
  return (
    <article className="product-card">
      <Link href={`/product/${product?.slug}`} className="product-image" aria-label={`View ${product?.name}`}>
        {product?.image ? (
          <Image src={product.image} alt={product?.name || "Product"} width={500} height={400} />
        ) : <span className="image-placeholder">TECHPULSE</span>}
        <span className={`trend-pill ${isDown ? "trend-down" : "trend-up"}`}>
          {isDown ? "↓" : "↑"} {Math.abs(Number(product?.trendPercent) || 0)}%
        </span>
      </Link>
      <div className="product-card-content">
        <p className="eyebrow">{product?.brand || "Featured product"}</p>
        <Link href={`/product/${product?.slug}`} className="product-title">{product?.name || "Product"}</Link>
        <p className="product-description">{product?.description || "Compare prices and track this product’s latest market movement."}</p>
        <div className="price-row">
          <strong>{formatPrice(product?.currentPrice)}</strong>
          {product?.previousPrice && <del>{formatPrice(product.previousPrice)}</del>}
        </div>
        <Link href={`/product/${product?.slug}`} className="text-link">Explore product <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
}
