import Navbar from "../components/NAvbar";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeItem,
    cartTotal,
  } = useCart();

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar timeLeft="" />

      <div className="max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-semibold mb-6">
          Your Cart
        </h2>

        {cart.length === 0 ? (
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <p className="text-gray-500">
              Your cart is empty.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded-lg shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                {/* Product Info */}
                <div className="flex items-center gap-4">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-md"
                  />

                  <div>
                    <h3 className="font-medium text-sm">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 text-sm">
                      ₹ {item.price}
                    </p>

                    <p className="text-gray-800 text-sm font-medium mt-1">
                      Subtotal: ₹ {item.price * item.quantity}
                    </p>
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="px-3 py-1 border rounded-md"
                  >
                    -
                  </button>

                  <span className="text-sm">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="px-3 py-1 border rounded-md"
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="ml-4 text-red-500 text-sm underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            {/* Cart Total */}
            <div className="bg-white p-4 rounded-lg shadow-sm flex justify-between items-center mt-6">
              <h3 className="font-semibold">
                Total
              </h3>

              <p className="font-semibold text-lg">
                ₹ {cartTotal}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;