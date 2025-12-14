import { useState } from "react";
import { Heart, ShoppingCart, Eye } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

export default function ProductCard({ product }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const { addToCart } = useCart();
  const nav = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleViewProduct = (e) => {
    e.preventDefault();
    e.stopPropagation();
    nav(`/product/${product.id}`);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="group relative bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition cursor-pointer block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* category badge */}
      {product.category && (
        <div className="absolute top-3 left-3 z-10">
          <span className="bg-white text-xs font-semibold px-3 py-1 rounded-full text-violet-600 border border-violet-200">
            {typeof product.category === "object"
              ? product.category.name
              : product.category}
          </span>
        </div>
      )}

      {/* wishlist button */}
      <button
        onClick={handleToggleWishlist}
        className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition ${
          isWishlisted
            ? "bg-red-500 text-white"
            : "bg-white text-gray-600 hover:bg-red-500 hover:text-white"
        }`}
      >
        <Heart
          className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`}
        />
      </button>

      {/* image section */}
      <div className="relative h-64 bg-gray-50 flex items-center justify-center overflow-hidden">
        <img
          src={product.images?.[0] || product.image}
          alt={product.title}
          className={`max-h-full max-w-full object-contain p-4 transition-transform duration-300 ${
            isHovered ? "scale-105" : "scale-100"
          }`}
        />

        {/* hover actions */}
        <div
          className={`absolute inset-0 bg-black/40 flex items-end justify-center pb-4 transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex gap-2">
            <button
              onClick={handleAddToCart}
              className="bg-white text-violet-600 px-4 py-2 rounded-full text-sm font-semibold hover:bg-violet-600 hover:text-white transition"
            >
              <ShoppingCart className="w-4 h-4 inline mr-1" />
              add to cart
            </button>

            <button
              onClick={handleViewProduct}
              className="bg-white text-gray-700 w-9 h-9 rounded-full flex items-center justify-center hover:bg-violet-600 hover:text-white transition"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* product info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2 min-h-[2.75rem] group-hover:text-violet-600 transition-colors">
          {product.title}
        </h3>

        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-gray-900">
            ₹{product.price}
          </span>

          <button
            onClick={handleAddToCart}
            className="bg-violet-600 text-white w-9 h-9 rounded-full flex items-center justify-center hover:bg-violet-700 transition"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Link>
  );
}
