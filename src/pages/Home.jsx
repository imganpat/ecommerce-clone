import { useEffect, useState } from "react";
import { ArrowUp, Search } from "lucide-react";
import {
  fetchProducts,
  fetchCategories,
  fetchProductsByCategory,
} from "../services/api";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import { NavLink } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      try {
        const [p, c] = await Promise.all([fetchProducts(), fetchCategories()]);
        if (mounted) {
          setProducts(p);
          setCats(c);
        }
      } catch (err) {
        console.error("failed to load products", err);
      } finally {
        mounted && setLoading(false);
      }
    };

    load();
    return () => (mounted = false);
  }, []);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="min-h-screen bg-gray-100">
        {/* hero section */}
        <div className="bg-gradient-to-r from-violet-600 to-purple-600 text-white py-16 px-4">
          <div className="container mx-auto max-w-7xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Discover amazing products
            </h1>
            <p className="text-lg text-white/90 mb-8">
              shop the latest trends with exclusive deals
            </p>

            {/* search bar */}
            <div className="max-w-2xl">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 shadow-md"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto max-w-7xl px-4 py-8">
          {/* categories */}
          <div className="flex gap-2 overflow-x-auto pb-3 mb-8">
            <button
              onClick={async () => {
                setActiveCategory(null);
                setLoading(true);
                const p = await fetchProducts();
                setProducts(p);
                setLoading(false);
              }}
              className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-semibold transition ${
                activeCategory === null
                  ? "bg-violet-600 text-white"
                  : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              All products
            </button>

            {cats.map((cat) => (
              <button
                key={cat.id}
                onClick={async () => {
                  setActiveCategory(cat);
                  setLoading(true);
                  const p = await fetchProductsByCategory(cat.id);
                  setProducts(p);
                  setLoading(false);
                }}
                className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-semibold transition ${
                  activeCategory?.id === cat.id
                    ? "bg-violet-600 text-white"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* result count */}
          <p className="text-gray-600 mb-6">
            Showing{" "}
            <span className="font-semibold text-gray-800">
              {filteredProducts.length}
            </span>{" "}
            products
          </p>

          {/* loading */}
          {loading ? (
            <Loader />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

          {/* empty result */}
          {!loading && filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                no products found
              </h3>
              <p className="text-gray-600">
                try adjusting your search or filters
              </p>
            </div>
          )}
        </div>
      </div>

      {/* scroll to top button */}
      <NavLink
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-4 right-4 bg-violet-600 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-violet-700 transition"
      >
        <ArrowUp />
      </NavLink>
    </>
  );
}
