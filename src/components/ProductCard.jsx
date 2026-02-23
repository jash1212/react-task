import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white shadow-sm rounded-lg p-4 flex flex-col">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-40 object-cover rounded-md mb-3"
      />

      <h3 className="text-sm font-medium mb-2">
        {product.title}
      </h3>

      <p className="text-gray-700 font-semibold mb-3">
        ₹ {product.price}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="mt-auto bg-black text-white py-2 rounded-md hover:opacity-90"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;