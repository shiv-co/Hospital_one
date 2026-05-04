import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoadingSpinner from "./components/LoadingSpinner";
import ProtectedPatientRoute from "./components/ProtectedPatientRoute";

const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const AdminLoginPage = lazy(() => import("./pages/AdminLoginPage"));
const AdminDashboardPage = lazy(() => import("./pages/AdminDashboardPage"));
const AppointmentPage = lazy(() => import("./pages/AppointmentPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const PatientDashboardPage = lazy(() => import("./pages/PatientDashboardPage"));
const PatientLoginPage = lazy(() => import("./pages/PatientLoginPage"));
const PatientSignupPage = lazy(() => import("./pages/PatientSignupPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));

function App() {
  return (
    <BrowserRouter basename="/">
      <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><LoadingSpinner label="Loading page" /></div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/appointment" element={<AppointmentPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin-login" element={<AdminLoginPage />} />
          <Route path="/admin-dashboard" element={<AdminDashboardPage />} />
          <Route path="/login" element={<PatientLoginPage />} />
          <Route path="/signup" element={<PatientSignupPage />} />
          <Route
            path="/patient-dashboard"
            element={
              <ProtectedPatientRoute>
                <PatientDashboardPage />
              </ProtectedPatientRoute>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
