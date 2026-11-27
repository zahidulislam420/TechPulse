import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, getProduct } from "../../../services/catalog";

const specs = ["cores", "threads", "baseClock", "boostClock", "socket", "tdp"];
const specLabels = { cores: "Cores", threads: "Threads", baseClock: "Base clock", boostClock: "Boost clock", socket: "Socket", tdp: "TDP" };

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product || typeof product !== "object" || Array.isArray(product)) notFound();
  const trendDown = product.trend === "down";
  const details = product.specs && typeof product.specs === "object" ? Object.entries(product.specs) : specs.filter((key) => product.specs?.[key]).map((key) => [key, product.specs[key]]);

  return <main className="inner-page product-page">
    <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>{product?.category || "Products"}</span><span>/</span><span>{product?.name}</span></div>
    <div className="product-detail-grid">
      <div className="detail-image">{product?.image ? <Image src={product.image} alt={product?.name || "Product"} width={900} height={700} priority /> : <span className="image-placeholder">TECHPULSE</span>}<span className={`trend-pill ${trendDown ? "trend-down" : "trend-up"}`}>{trendDown ? "↓" : "↑"} {Math.abs(Number(product?.trendPercent) || 0)}%</span></div>
      <div className="detail-copy"><p className="eyebrow">{product?.brand || "TECHPULSE FIND"}</p><h1>{product?.name}</h1><p className="detail-description">{product?.description || "Track this product’s price and compare offers from available stores."}</p>
        <div className="detail-price"><strong>{formatPrice(product?.currentPrice)}</strong>{product?.previousPrice && <del>{formatPrice(product.previousPrice)}</del>}<span>{product?.unit || "current listed price"}</span></div>
        <div className="detail-trend"><span className={`trend-pill ${trendDown ? "trend-down" : "trend-up"}`}>{trendDown ? "↓ Price falling" : "↑ Price rising"}</span><p>Price movement: {Math.abs(Number(product?.trendPercent) || 0)}%</p></div>
        {Array.isArray(product?.stores) && product.stores.length > 0 && <section className="detail-section"><h2>Available stores</h2><div className="store-list">{product.stores.map((store, index) => <div className="store-row" key={store?._id || store?.name || index}><div><strong>{store?.name || "Retailer"}</strong><span>{formatPrice(store?.price)}</span></div>{store?.url && <a className="button-primary" href={store.url} target="_blank" rel="noreferrer">Visit store ↗</a>}</div>)}</div></section>}
      </div>
    </div>
    {details.length > 0 && <section className="detail-section specifications"><p className="eyebrow">AT A GLANCE</p><h2>Specifications</h2><div className="spec-grid">{details.map(([key, value]) => <div className="spec-item" key={key}><span>{specLabels[key] || key.replace(/([A-Z])/g, " $1")}</span><strong>{String(value)}</strong></div>)}</div></section>}
    {Array.isArray(product?.priceHistory) && product.priceHistory.length > 0 && <section className="detail-section"><p className="eyebrow">PRICE TRACKER</p><h2>Price history</h2><div className="history-list">{product.priceHistory.map((item, index) => <div className="history-row" key={item?.date || index}><span>{item?.date}</span><strong>{formatPrice(item?.price)}</strong></div>)}</div></section>}
  </main>;
}
