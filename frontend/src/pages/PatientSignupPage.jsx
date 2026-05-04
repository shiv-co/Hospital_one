import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { authApi, getApiErrorMessage } from "../api/apiClient";
import LoadingSpinner from "../components/LoadingSpinner";
import { useAuth } from "../contexts/AuthContext";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  password: "",
  dateOfBirth: "",
  gender: "",
};

function validateForm(formData) {
  const nextErrors = {};

  if (!formData.name.trim()) {
    nextErrors.name = "Name is required.";
  }

  if (!formData.email.trim()) {
    nextErrors.email = "Email is required.";
  }

  if (!formData.phone.trim()) {
    nextErrors.phone = "Phone number is required.";
  }

  if (formData.password.length < 6) {
    nextErrors.password = "Password must be at least 6 characters.";
  }

  if (!formData.dateOfBirth) {
    nextErrors.dateOfBirth = "Date of birth is required.";
  }

  if (!formData.gender) {
    nextErrors.gender = "Please choose a gender option.";
  }

  return nextErrors;
}

function PatientSignupPage() {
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

      const response = await authApi.signupPatient({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
      });

      login({ token: response.token, user: response.data });
      setSuccessMessage(response.message || "Patient account created successfully.");

      window.setTimeout(() => {
        navigate("/patient-dashboard");
      }, 700);
    } catch (error) {
      console.error(error.payload || error);
      setErrorMessage(getApiErrorMessage(error, "Signup failed"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-cloud to-skysoft px-4 py-10 sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[2rem] bg-white shadow-soft lg:grid-cols-[0.9fr_1.1fr]">
          <section className="hidden bg-primary px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-100">Patient Access</p>
              <h1 className="mt-6 text-4xl font-semibold leading-tight">Create your hospital account with confidence.</h1>
              <p className="mt-6 max-w-md text-base leading-8 text-blue-100">
                Sign up to manage consultations, appointments, and your care journey from one clean patient portal.
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-white/20 bg-white/10 p-6">
              <p className="text-sm font-medium text-blue-100">Why patients choose this portal</p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-white">
                <li>Quick appointment access</li>
                <li>Secure healthcare login</li>
                <li>Mobile-friendly patient experience</li>
              </ul>
            </div>
          </section>

          <section className="px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
            <div className="mx-auto max-w-md">
              <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                Patient Signup
              </span>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-ink">Create your account</h2>
              <p className="mt-3 text-sm leading-7 text-slategray">
                Register once and keep your clinic appointments, reports, and history in one place.
              </p>

              <form className="mt-8 grid gap-5" onSubmit={handleSubmit} noValidate>
                <label className="grid gap-2 text-sm font-medium text-ink">
                  Name
                  <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name" className="input-field" />
                  {fieldErrors.name && <span className="text-xs text-red-600">{fieldErrors.name}</span>}
                </label>

                <label className="grid gap-2 text-sm font-medium text-ink">
                  Email
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" className="input-field" />
                  {fieldErrors.email && <span className="text-xs text-red-600">{fieldErrors.email}</span>}
                </label>

                <label className="grid gap-2 text-sm font-medium text-ink">
                  Phone
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter your phone number" className="input-field" />
                  {fieldErrors.phone && <span className="text-xs text-red-600">{fieldErrors.phone}</span>}
                </label>

                <label className="grid gap-2 text-sm font-medium text-ink">
                  Password
                  <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Create a secure password" className="input-field" />
                  {fieldErrors.password && <span className="text-xs text-red-600">{fieldErrors.password}</span>}
                </label>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-medium text-ink">
                    Date of Birth
                    <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} className="input-field" />
                    {fieldErrors.dateOfBirth && <span className="text-xs text-red-600">{fieldErrors.dateOfBirth}</span>}
                  </label>

                  <label className="grid gap-2 text-sm font-medium text-ink">
                    Gender
                    <select name="gender" value={formData.gender} onChange={handleChange} className="input-field">
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                      <option value="prefer-not-to-say">Prefer not to say</option>
                    </select>
                    {fieldErrors.gender && <span className="text-xs text-red-600">{fieldErrors.gender}</span>}
                  </label>
                </div>

                {successMessage && <div className="status-message bg-emerald-50 text-emerald-700">{successMessage}</div>}
                {errorMessage && <div className="status-message bg-red-50 text-red-600">{errorMessage}</div>}

                <button type="submit" disabled={isSubmitting} className="btn-primary text-base">
                  {isSubmitting ? <LoadingSpinner label="Creating Account" /> : "Create Account"}
                </button>
              </form>

              <p className="mt-6 text-sm text-slategray">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-primary">
                  Login here
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default PatientSignupPage;
