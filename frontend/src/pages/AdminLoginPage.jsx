import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { authApi, getApiErrorMessage } from "../api/apiClient";
import LoadingSpinner from "../components/LoadingSpinner";

const initialFormData = {
  email: "",
  password: "",
};

function AdminLoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const response = await authApi.loginAdmin(formData);
      window.localStorage.setItem("adminToken", response.token);
      setSuccessMessage(response.message || "Admin login successful.");

      window.setTimeout(() => {
        navigate("/admin-dashboard");
      }, 600);
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, "Unable to log the admin in right now."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-skysoft px-4 py-10 sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl items-center justify-center">
        <div className="w-full overflow-hidden rounded-[2rem] bg-white shadow-soft">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <section className="hidden bg-ink px-10 py-12 text-white lg:block">
              <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-blue-100">
                Admin Access
              </span>
              <h1 className="mt-6 text-4xl font-semibold leading-tight">Secure sign in for hospital administration.</h1>
              <p className="mt-6 max-w-md text-base leading-8 text-slate-300">
                Access staff operations with a clean, minimal interface designed for fast and focused workflow entry.
              </p>
              <div className="mt-10 rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
                <p className="text-sm font-medium text-blue-100">Protected admin workflow</p>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  This sign-in uses the backend admin authentication endpoint and preserves the token for dashboard access.
                </p>
              </div>
            </section>

            <section className="px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
              <div className="mx-auto max-w-md">
                <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                  Admin Login
                </span>
                <h2 className="mt-6 text-3xl font-semibold tracking-tight text-ink">Sign in as administrator</h2>
                <p className="mt-3 text-sm leading-7 text-slategray">
                  Enter your admin credentials to continue to the dashboard.
                </p>

                <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
                  <label className="grid gap-2 text-sm font-medium text-ink">
                    Email
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter admin email" className="input-field" required />
                  </label>

                  <label className="grid gap-2 text-sm font-medium text-ink">
                    Password
                    <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter password" className="input-field" required />
                  </label>

                  {successMessage && <div className="status-message bg-emerald-50 text-emerald-700">{successMessage}</div>}
                  {errorMessage && <div className="status-message bg-red-50 text-red-600">{errorMessage}</div>}

                  <button type="submit" disabled={isSubmitting} className="btn-primary text-base">
                    {isSubmitting ? <LoadingSpinner label="Signing In" /> : "Admin Login"}
                  </button>
                </form>

                <p className="mt-6 text-sm text-slategray">
                  Need patient access instead?{" "}
                  <Link to="/login" className="font-semibold text-primary">
                    Patient login
                  </Link>
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

export default AdminLoginPage;
