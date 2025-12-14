import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, total } = useCart();
  const nav = useNavigate();

  // empty cart state
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="text-center p-8 rounded-xl">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-5">
            <ShoppingBag className="w-10 h-10 text-gray-400" />
          </div>

          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Your cart is empty
          </h2>
          <p className="text-gray-600 mb-6">
            add some products to get started
          </p>

          <button
            onClick={() => nav("/")}
            className="inline-flex items-center gap-2 bg-violet-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-violet-700 transition"
          >
            start shopping
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-1">
            Shopping cart
          </h2>
          <p className="text-gray-600">
            {items.length} {items.length === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* left side items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5 shadow-sm hover:shadow-md transition"
              >
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                  {/* product image */}
                  <div className="flex-shrink-0 mx-auto sm:mx-0">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden">
                      <img
                        src={item.images?.[0] || item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* product info */}
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <h3 className="font-semibold text-gray-800 text-base sm:text-lg line-clamp-2">
                        {item.title}
                      </h3>

                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xl font-bold text-gray-900">
                          ₹{item.price}
                        </span>
                        <span className="text-sm text-gray-500">each</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-3">
                      {/* quantity controls */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              Math.max(1, item.quantity - 1)
                            )
                          }
                          className="w-9 h-9 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition"
                        >
                          <Minus className="w-4 h-4 text-gray-700" />
                        </button>

                        <span className="w-12 text-center font-semibold text-gray-800">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="w-9 h-9 rounded-lg bg-violet-600 hover:bg-violet-700 flex items-center justify-center transition"
                        >
                          <Plus className="w-4 h-4 text-white" />
                        </button>
                      </div>

                      {/* remove button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="flex items-center gap-2 text-red-600 hover:text-red-700 text-sm font-medium px-3 py-2 rounded-md hover:bg-red-50 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>

                {/* subtotal */}
                <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
                  <span className="text-sm text-gray-600">Sub-total</span>
                  <span className="text-lg font-bold text-gray-900">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* order summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-16 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-800 mb-6">
                Order summary
              </h3>

              <div className="space-y-4 mb-6 text-gray-700">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold">₹{total.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-600">free</span>
                </div>

                <div className="flex justify-between">
                  <span>Tax (18%)</span>
                  <span className="font-semibold">
                    ₹{(total * 0.18).toFixed(2)}
                  </span>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-800">
                      Total
                    </span>
                    <span className="text-2xl font-bold text-violet-600">
                      ₹{(total * 1.18).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => nav("/checkout")}
                className="w-full bg-violet-600 text-white py-3 rounded-lg font-semibold hover:bg-violet-700 transition flex items-center justify-center gap-2 mb-3"
              >
                Proceed to checkout
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => nav("/")}
                className="block w-full text-center text-violet-600 font-medium hover:text-violet-700 transition"
              >
                continue shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
