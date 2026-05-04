import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { authApi, getApiErrorMessage } from "../api/apiClient";
import LoadingSpinner from "../components/LoadingSpinner";
import { useAuth } from "../contexts/AuthContext";

const initialFormData = {
  email: "",
  password: "",
};

function validateForm(formData) {
  const nextErrors = {};

  if (!formData.email.trim()) {
    nextErrors.email = "Email is required.";
  }

  if (!formData.password.trim()) {
    nextErrors.password = "Password is required.";
  }

  return nextErrors;
}

function PatientLoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState(initialFormData);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    setFieldErrors(validationErrors);
    setSuccessMessage("");
    setErrorMessage("");

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await authApi.loginPatient(formData);
      login({ token: response.token, user: response.data });
      setSuccessMessage(response.message || "Patient login successful.");

      window.setTimeout(() => {
        navigate("/patient-dashboard");
      }, 600);
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, "Unable to log you in right now."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-cloud to-skysoft px-4 py-10 sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[2rem] bg-white shadow-soft lg:grid-cols-[0.95fr_1.05fr]">
          <section className="hidden bg-blue-50 px-10 py-12 lg:block">
            <span className="inline-flex rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary shadow-sm">
              Welcome Back
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-ink">Patient login with a calm, secure experience.</h1>
            <p className="mt-6 max-w-md text-base leading-8 text-slategray">
              Access your appointments, medical records, and uploaded reports from one patient-first dashboard.
            </p>
            <div className="mt-10 space-y-4">
              <div className="rounded-[1.5rem] bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                <p className="text-sm font-medium text-slategray">Fast access</p>
                <p className="mt-2 text-lg font-semibold text-ink">Login and manage your care in moments.</p>
              </div>
              <div className="rounded-[1.5rem] bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
                <p className="text-sm font-medium text-slategray">Trusted connection</p>
                <p className="mt-2 text-lg font-semibold text-ink">Built for a secure, patient-first hospital workflow.</p>
              </div>
            </div>
          </section>

          <section className="px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
            <div className="mx-auto max-w-md">
              <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                Patient Login
              </span>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-ink">Sign in to your account</h2>
              <p className="mt-3 text-sm leading-7 text-slategray">
                Use your registered email and password to continue.
              </p>

              <form className="mt-8 grid gap-5" onSubmit={handleSubmit} noValidate>
                <label className="grid gap-2 text-sm font-medium text-ink">
                  Email
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="input-field"
                    required
                  />
                  {fieldErrors.email && <span className="text-xs text-red-600">{fieldErrors.email}</span>}
                </label>

                <label className="grid gap-2 text-sm font-medium text-ink">
                  Password
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="input-field"
                    required
                  />
                  {fieldErrors.password && <span className="text-xs text-red-600">{fieldErrors.password}</span>}
                </label>

                {successMessage && <div className="status-message bg-emerald-50 text-emerald-700">{successMessage}</div>}
                {errorMessage && <div className="status-message bg-red-50 text-red-600">{errorMessage}</div>}

                <button type="submit" disabled={isSubmitting} className="btn-primary text-base">
                  {isSubmitting ? <LoadingSpinner label="Signing In" /> : "Login"}
                </button>
              </form>

              <p className="mt-6 text-sm text-slategray">
                New patient?{" "}
                <Link to="/signup" className="font-semibold text-primary">
                  Create an account
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default PatientLoginPage;
