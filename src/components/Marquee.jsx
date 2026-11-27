export default function Marquee({ products = [] }) {
  if (!products.length) return null;
  const items = [...products, ...products];
  return <div className="ticker" aria-label="Trending products"><div className="ticker-track">{items.map((product, index) => <span key={`${product?._id || product?.name}-${index}`}><i />{product?.name}</span>)}</div></div>;
}
