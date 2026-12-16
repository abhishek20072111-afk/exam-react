import ProductCard from "./ProductCard";

function ProductList({ products }) {

  return (
    <div>

      <h2  className="text-xl font-bold text-green-600 m-5">Product List ({products.length})</h2>
<div className="bg-red-700 p-5">
      <ul>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </ul>
</div>
    </div>
  );
}

export default ProductList;