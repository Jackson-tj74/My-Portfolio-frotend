import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { useAuth } from "../Context/useAuth";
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
    <main id="main" className="login-page">
      <div className="login-shell">
        <header className="login-header">
          <Link to="/" className="login-brand" aria-label="Tuyikunde Jackson portfolio home"><span>TJ</span><span>Tuyikunde Jackson</span></Link>
          <Link to="/" className="login-back">Back to portfolio <span aria-hidden="true">↗</span></Link>
        </header>

        <div className="login-content">
          <aside className="login-editorial">
            <p className="login-kicker">Private area / 01</p>
            <h2>Portfolio<br />management.</h2>
            <p>Manage your projects, profile, and messages in one place.</p>
            <span className="login-watermark" aria-hidden="true">TJ</span>
          </aside>

          <section className="login-card">
            <div className="login-card-heading">
              <div className="login-icon"><ShieldCheck size={23} /></div>
              <p className="login-label">Dashboard access</p>
              <h1>Welcome back</h1>
              <p>Sign in to manage your portfolio content.</p>
            </div>

            {error && <div role="alert" className="login-error">{error}</div>}

            <form onSubmit={handleSubmit} className="login-form">
              <label>
                <span>Email address</span>
                <span className="login-input-wrap">
                  <Mail size={17} aria-hidden="true" />
                  <input name="email" type="email" autoComplete="email" required value={form.email} onChange={update} placeholder="you@example.com" />
                </span>
              </label>
              <label>
                <span>Password</span>
                <span className="login-input-wrap">
                  <LockKeyhole size={17} aria-hidden="true" />
                  <input name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required value={form.password} onChange={update} placeholder="Enter your password" />
                  <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
                </span>
              </label>
              <button type="submit" disabled={loading} className="login-submit">
                {loading ? <><span className="login-spinner" />Signing in…</> : <>Sign in <ArrowRight size={16} /></>}
              </button>
            </form>
            <p className="login-note">Provider-only access to your portfolio dashboard.</p>
          </section>
        </div>
        <footer className="login-footer"><span>© 2026 Tuyikunde Jackson</span><span>Secure dashboard access</span></footer>
      </div>
    </main>
  );
};

export default Login;
