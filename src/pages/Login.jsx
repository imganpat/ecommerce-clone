import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { Lock, Mail } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const nav = useNavigate();
  const [err, setErr] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr(null);
    try {
      await login(email, password);
      nav("/");
    } catch (error) {
      setErr("invalid email or password");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-xl shadow-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back
          </h1>
          <p className="text-gray-600 mt-2">
            Log in to access your account
          </p>
        </div>

        {/* showing error message */}
        {err && (
          <div className="mb-4 text-red-600 bg-red-100 border border-red-200 p-3 rounded-md text-sm">
            {err}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-6">
          {/* email field */}
          <div className="space-y-1">
            <label
              htmlFor="email"
              className="text-sm font-medium text-gray-700"
            >
              Email address
            </label>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                id="email"
                placeholder="example@gmail.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-violet-500 transition"
              />
            </div>
          </div>

          {/* password field */}
          <div className="space-y-1">
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700"
            >
              Password
            </label>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="password"
                id="password"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-violet-500 transition"
              />
            </div>

            <div className="text-right">
              <button
                type="button"
                className="text-xs text-violet-600 hover:text-violet-700 font-medium"
              >
                Forgot password?
              </button>
            </div>
          </div>

          {/* submit button */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition"
          >
            Log in
          </button>

          {/* signup link */}
          <p className="text-center text-gray-700 text-sm">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-violet-600 font-semibold hover:text-violet-700"
            >
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
