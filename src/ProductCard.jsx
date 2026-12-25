function ProductCard({ name, price, inStock }) {
  return (
    <li>
      {name} - ${price}{" "}
      {inStock ? "(In stock)" : "(Out of stock)"}
    </li>
  );
}

export default ProductCard;