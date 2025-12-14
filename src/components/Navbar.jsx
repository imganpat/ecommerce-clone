import { Link, NavLink } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import { ShoppingCart, Menu, X, ShoppingBag } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { items } = useCart();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        {/* logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-violet-600"
        >
          <ShoppingBag className="w-7 h-7" />
          Shoply
        </Link>

        {/* desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm font-medium ${
                isActive
                  ? "text-violet-600 border-b-2 border-violet-600 pb-1"
                  : "text-gray-600 hover:text-violet-600"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `relative flex items-center ${
                isActive
                  ? "text-violet-600 border-b-2 border-violet-600 pb-1"
                  : "text-gray-600 hover:text-violet-600"
              }`
            }
          >
            <ShoppingCart className="w-5 h-5" />
            {items.length > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {items.length}
              </span>
            )}
          </NavLink>

          {user ? (
            <div className="flex items-center gap-3 ml-4">
              <span className="text-sm text-gray-700">
                Hi, {user.email.split("@")[0]}
              </span>
              <button
                onClick={logout}
                className="text-sm text-red-600 hover:text-red-700"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 bg-violet-600 text-white rounded-md text-sm hover:bg-violet-700 transition"
            >
              Log in
            </Link>
          )}
        </nav>

        {/* mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-md border border-gray-300"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-4">
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="block text-gray-700 font-medium"
          >
            Home
          </NavLink>

          <NavLink
            to="/cart"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 text-gray-700 font-medium"
          >
            <ShoppingCart className="w-5 h-5" />
            Cart
            {items.length > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {items.length}
              </span>
            )}
          </NavLink>

          {user ? (
            <>
              <span className="text-sm text-gray-700">
                Hi, {user.email.split("@")[0]}
              </span>
              <button
                onClick={logout}
                className="text-sm text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="inline-block px-4 py-2 bg-violet-600 text-white rounded-md text-sm"
            >
              Log in
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
