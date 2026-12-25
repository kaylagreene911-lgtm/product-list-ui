import { ProductCard } from "./ProductCard";

export function ProductList({ products }) {
  return (
    <section className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          category={product.category}
          inStock={product.inStock}
        />
      ))}
    </section>
  );
}