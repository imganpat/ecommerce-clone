import { useCart } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const nav = useNavigate();
  const [processing, setProcessing] = useState(false);

  const placeOrder = () => {
    setProcessing(true);

    setTimeout(() => {
      clearCart();
      setProcessing(false);
      nav("/");
      alert("order placed successfully!");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Checkout
        </h1>

        {/* checkout card */}
        <div className="bg-white border border-gray-200 shadow-md rounded-xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <ShoppingBag className="w-6 h-6 text-violet-600" />
            <h2 className="text-xl font-semibold text-gray-800">
              Order summary
            </h2>
          </div>

          {/* items list */}
          <div className="space-y-3 mb-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-start bg-gray-50 border border-gray-200 p-4 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-800">
                    {item.title}
                  </p>
                  <p className="text-gray-600 text-sm">
                    Qty: {item.quantity}
                  </p>
                </div>

                <span className="text-lg font-semibold text-gray-900">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}

            {items.length === 0 && (
              <p className="text-center text-gray-600 py-6">
                Your cart is empty
              </p>
            )}
          </div>

          {/* total */}
          <div className="flex justify-between items-center py-4 border-t border-gray-200">
            <span className="text-lg font-semibold text-gray-800">
              Total amount
            </span>
            <span className="text-2xl font-bold text-violet-600">
              ₹{total.toFixed(2)}
            </span>
          </div>

          {/* place order button */}
          <button
            disabled={processing || items.length === 0}
            onClick={placeOrder}
            className="w-full py-3 mt-6 rounded-lg font-semibold text-white bg-violet-600 hover:bg-violet-700 transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {processing ? (
              "Placing order..."
            ) : (
              <>
                <CheckCircle className="w-5 h-5" />
                Place order
              </>
            )}
          </button>

          {/* continue shopping */}
          <button
            onClick={() => nav("/")}
            className="block w-full mt-4 text-center text-violet-600 font-medium hover:text-violet-700 transition"
          >
            continue shopping
          </button>
        </div>
      </div>
    </div>
  );
}
