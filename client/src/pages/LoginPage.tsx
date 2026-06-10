import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-pact-night p-4">
      <form onSubmit={handleSubmit} className="pixel-panel w-full max-w-sm bg-pact-cream">
        <h1 className="mb-4 text-center text-sm">🐾 Pixel Pact</h1>
        <p className="mb-4 text-center text-[10px] text-pact-night/70">Log in to your couple world</p>

        {error && <p className="mb-3 text-[10px] text-red-600">{error}</p>}

        <label className="mb-1 block text-[10px]">Email</label>
        <input
          type="email"
          required
          className="pixel-input mb-3 w-full"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="mb-1 block text-[10px]">Password</label>
        <input
          type="password"
          required
          className="pixel-input mb-4 w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" disabled={isSubmitting} className="pixel-btn-primary w-full">
          {isSubmitting ? "Logging in..." : "Log In"}
        </button>

        <p className="mt-4 text-center text-[10px]">
          No account?{" "}
          <Link to="/register" className="text-pact-purple underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};
