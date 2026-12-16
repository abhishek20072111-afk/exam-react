function ProductCard({ product }) {

  return (
    <li>
      <b>{product.name}</b> — {product.price}
    </li>
  );

}

export default ProductCard;