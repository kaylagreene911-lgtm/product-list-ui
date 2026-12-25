export function ProductCard({ name, price, category, inStock }) {
  return (
    <article className="product-card">
      <span className="product-category">{category}</span>
      <h2 className="product-name">{name}</h2>
      <p className="product-price">${price.toFixed(2)}</p>
      <p className={inStock ? "status in-stock" : "status out-of-stock"}>
        {inStock ? "In stock" : "Out of stock"}
      </p>
    </article>
  );
}