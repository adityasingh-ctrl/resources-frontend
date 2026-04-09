
const ProductCard = (({ product, onAdd }: any) => {
  return (
    <div className="border p-4 rounded shadow">
      <img src={product.thumbnail} className="h-40 w-full object-cover" />

      <h2 className="font-bold mt-2">{product.title}</h2>

      <p>₹ {product.price}</p>
      <p>⭐ {product.rating}</p>
      <p>🏷 {product.discountPercentage}% off</p>
      <p>📦 Stock: {product.stock}</p>

      <button
        onClick={() => onAdd(product)}
        className="mt-2 bg-purple-500 text-white px-2 py-1 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
});

export default ProductCard;
