import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [petName, setPetName] = useState("Mochi");
  const [petType, setPetType] = useState("cat");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await register({ username, email, password, petName, petType });
      navigate("/");
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-pact-night p-4">
      <form onSubmit={handleSubmit} className="pixel-panel w-full max-w-sm bg-pact-cream">
        <h1 className="mb-4 text-center text-sm">🐾 Pixel Pact</h1>
        <p className="mb-4 text-center text-[10px] text-pact-night/70">Create your couple world</p>

        {error && <p className="mb-3 text-[10px] text-red-600">{error}</p>}

        <label className="mb-1 block text-[10px]">Username</label>
        <input
          required
          className="pixel-input mb-3 w-full"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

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
          className="pixel-input mb-3 w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="mb-4 grid grid-cols-2 gap-2">
          <div>
            <label className="mb-1 block text-[10px]">Pet Name</label>
            <input
              className="pixel-input w-full"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1 block text-[10px]">Pet Type</label>
            <select
              className="pixel-input w-full"
              value={petType}
              onChange={(e) => setPetType(e.target.value)}
            >
              <option value="cat">Cat</option>
              <option value="dog">Dog</option>
              <option value="dino">Dino</option>
            </select>
          </div>
        </div>

        <button type="submit" disabled={isSubmitting} className="pixel-btn-primary w-full">
          {isSubmitting ? "Creating..." : "Create Account"}
        </button>

        <p className="mt-4 text-center text-[10px]">
          Already have an account?{" "}
          <Link to="/login" className="text-pact-purple underline">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
};
