import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../services/api";
import Loader from "../components/Loader";
import { useCart } from "../contexts/CartContext";
import { ShoppingCart, Heart } from "lucide-react";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {
    let mounted = true;

    fetchProductById(id)
      .then((p) => mounted && setProduct(p))
      .catch(console.error)
      .finally(() => mounted && setLoading(false));

    return () => (mounted = false);
  }, [id]);

  if (loading) return <Loader />;
  if (!product) return <div className="p-4">Product not found</div>;

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="bg-white border border-gray-200 p-8 rounded-xl shadow-md grid md:grid-cols-2 gap-10">
          {/* product image */}
          <div className="relative">
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className={`absolute top-4 right-4 z-10 w-11 h-11 rounded-full flex items-center justify-center transition ${
                isWishlisted
                  ? "bg-red-500 text-white"
                  : "bg-white text-gray-600 hover:bg-red-500 hover:text-white"
              }`}
            >
              <Heart
                className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`}
              />
            </button>

            <div className="w-full rounded-lg overflow-hidden flex items-center justify-center bg-gray-50">
              <img
                src={product.images?.[0] || product.image}
                alt={product.title}
                className="w-full max-h-[450px] object-contain p-6 transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>

          {/* product details */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {product.title}
            </h1>

            <div className="mt-4 text-3xl font-bold text-violet-600">
              ₹{product.price}
            </div>

            {product.category && (
              <span className="mt-3 text-sm max-w-fit font-semibold text-violet-600 border border-violet-200 px-4 py-1 rounded-full bg-violet-50">
                {typeof product.category === "string"
                  ? product.category
                  : product.category.name}
              </span>
            )}

            <p className="mt-6 text-gray-700 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-10 flex gap-4">
              <button
                onClick={() => addToCart(product, 1)}
                className="flex items-center gap-2 bg-violet-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-violet-700 transition"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>

              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="flex items-center justify-center w-14 h-14 rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-red-500 hover:text-white transition"
              >
                <Heart
                  className={`w-6 h-6 ${
                    isWishlisted ? "fill-red-500 text-red-500" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
