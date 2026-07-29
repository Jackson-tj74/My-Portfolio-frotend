import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { useAuth } from "../Context/AuthContext";
import { APIsRequestService } from "../Services/APIsRequestService";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);

    try {
      const response = await APIsRequestService.SignInAPI({
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });
      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(payload.error || payload.message || "Unable to sign in. Please check your details.");
      }
      if (!payload.token || !payload.user) throw new Error("The server returned an incomplete login response.");

      login(payload);
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(requestError.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fcfcfc] px-5 py-8 text-gray-900 sm:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col">
        <header className="flex items-center justify-between border-b border-gray-100 pb-6">
          <Link to="/" className="text-2xl font-black tracking-tighter text-gray-900">MY<span className="text-green-500">PORTFOLIO.</span></Link>
          <Link to="/" className="text-sm font-semibold text-gray-500 transition hover:text-green-500">Back to portfolio</Link>
        </header>

        <div className="flex flex-1 items-center justify-center py-12">
          <section className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-7 shadow-[0_20px_60px_rgba(17,24,39,.08)] sm:p-10">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-500 text-white shadow-lg shadow-green-200"><ShieldCheck size={26} /></div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-green-500">Dashboard access</p>
              <h1 className="text-3xl font-black tracking-tight">Welcome back</h1>
              <p className="mt-3 text-sm leading-6 text-gray-500">Sign in to manage your portfolio content.</p>
            </div>

            {error && <div role="alert" className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium leading-6 text-red-700">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-gray-700">Email address</span>
                <span className="relative block"><Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input name="email" type="email" autoComplete="email" required value={form.email} onChange={update} placeholder="you@example.com" className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10" />
                </span>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-gray-700">Password</span>
                <span className="relative block"><LockKeyhole size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required value={form.password} onChange={update} placeholder="Enter your password" className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-sm outline-none transition placeholder:text-gray-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10" />
                  <button type="button" onClick={() => setShowPassword((visible) => !visible)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700" aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                </span>
              </label>
              <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-500 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-200 transition hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-60">
                {loading ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Signing in...</> : <>Sign in <ArrowRight size={17} /></>}
              </button>
            </form>
            <p className="mt-7 text-center text-xs text-gray-400">Provider-only access to your portfolio dashboard.</p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Login;
