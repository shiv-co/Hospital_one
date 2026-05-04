import { useEffect, useState } from "react";
import apiClient, { appointmentsApi, getApiErrorMessage } from "../api/apiClient";
import LoadingSpinner from "./LoadingSpinner";
import { useAuth } from "../contexts/AuthContext";
import Input from "./Input";
import EmptyState from "./EmptyState";
import Button from "./Button";

const initialFormState = {
  name: "",
  phone: "",
  serviceId: "",
  appointmentDate: "",
  appointmentTime: "",
  message: "",
};

function validateAppointmentForm(formData) {
  const nextErrors = {};

  if (!formData.name.trim()) {
    nextErrors.name = "Name is required.";
  }

  if (!formData.phone.trim()) {
    nextErrors.phone = "Phone number is required.";
  }

  if (!formData.serviceId) {
    nextErrors.serviceId = "Please select a service.";
  }

  if (!formData.appointmentDate) {
    nextErrors.appointmentDate = "Choose an appointment date.";
  }

  if (!formData.appointmentTime) {
    nextErrors.appointmentTime = "Choose an appointment time.";
  }

  return nextErrors;
}

function AppointmentForm({ className = "" }) {
  const { isAuthenticated, currentUser } = useAuth();
  const [services, setServices] = useState([]);
  const [isServicesLoading, setIsServicesLoading] = useState(true);
  const [formData, setFormData] = useState(initialFormState);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setIsServicesLoading(true);
        const res = await apiClient.get("/services");
        const serviceData = res.data?.data || res.data;
        setServices(Array.isArray(serviceData) ? serviceData : []);
      } catch (error) {
        setStatus({
          type: "error",
          message: getApiErrorMessage(error, "Services could not be loaded for booking right now."),
        });
      } finally {
        setIsServicesLoading(false);
      }
    };

    fetchServices();
  }, []);

  useEffect(() => {
    if (currentUser) {
      setFormData((current) => ({
        ...current,
        name: currentUser.name || current.name,
        phone: currentUser.phone || current.phone,
      }));
    }
  }, [currentUser]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateAppointmentForm(formData);
    setFieldErrors(validationErrors);
    setStatus({ type: "", message: "" });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!isAuthenticated) {
      setStatus({
        type: "error",
        message: "Patient login is required before booking because the backend protects /api/appointments.",
      });
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await appointmentsApi.create({
        serviceId: formData.serviceId,
        appointmentDate: formData.appointmentDate,
        appointmentTime: formData.appointmentTime,
        symptoms: [
          formData.name ? `Name: ${formData.name}` : "",
          formData.phone ? `Phone: ${formData.phone}` : "",
          formData.message ? `Message: ${formData.message}` : "",
        ]
          .filter(Boolean)
          .join(" | "),
      });

      setStatus({
        type: "success",
        message: response.message || "Appointment booked successfully.",
      });
      setFormData({
        ...initialFormState,
        name: currentUser?.name || "",
        phone: currentUser?.phone || "",
      });
      setFieldErrors({});
    } catch (error) {
      setStatus({
        type: "error",
        message: getApiErrorMessage(error, "Unable to submit your appointment right now."),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`rounded-2xl border border-white/70 bg-white/95 p-6 shadow-lg transition-all duration-300 hover:shadow-xl sm:p-8 ${className}`}
    >
      <form className="grid gap-5" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <Input id="appointment-name" label="Name" type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your full name" error={fieldErrors.name} required />
          <Input id="appointment-phone" label="Phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Your phone number" error={fieldErrors.phone} required />
        </div>

        <label htmlFor="appointment-service" className="grid gap-2 text-sm font-medium text-ink">
          Service
          {isServicesLoading ? <div className="h-11 animate-pulse rounded-xl bg-blue-50" aria-hidden="true" /> : null}
          <select id="appointment-service" name="serviceId" value={formData.serviceId} onChange={handleChange} className="input-field" required aria-invalid={Boolean(fieldErrors.serviceId)}>
            <option value="">Select a service</option>
            {isServicesLoading ? (
              <option disabled>Loading services...</option>
            ) : services.length > 0 ? (
              services.map((service) => (
                <option key={service._id} value={service._id}>
                  {service.name}
                </option>
              ))
            ) : (
              <option disabled>No services available</option>
            )}
          </select>
          {fieldErrors.serviceId && <span className="text-xs text-red-600">{fieldErrors.serviceId}</span>}
        </label>
        {!isServicesLoading && services.length === 0 ? <EmptyState title="No services available" copy="Please check back in a while or contact support for assisted booking." /> : null}

        <div className="grid gap-5 sm:grid-cols-2">
          <Input id="appointment-date" label="Appointment Date" type="date" name="appointmentDate" value={formData.appointmentDate} onChange={handleChange} error={fieldErrors.appointmentDate} required />
          <Input id="appointment-time" label="Time" type="time" name="appointmentTime" value={formData.appointmentTime} onChange={handleChange} error={fieldErrors.appointmentTime} required />
        </div>

        <Input id="appointment-message" label="Message" as="textarea" name="message" value={formData.message} onChange={handleChange} rows="4" placeholder="Tell us about your concern" className="min-h-[120px] resize-none" />

        {status.message && status.type === "success" && (
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-emerald-700 shadow-sm" role="status" aria-live="polite">
            <p className="text-sm font-semibold">Appointment request submitted</p>
            <p className="mt-1 text-sm">{status.message}</p>
          </div>
        )}

        {status.message && status.type === "error" && (
          <div className="status-message bg-red-50 text-red-600">{status.message}</div>
        )}

        <Button type="submit" disabled={isSubmitting} className="text-base">
          {isSubmitting ? <LoadingSpinner label="Submitting" /> : "Confirm Appointment"}
        </Button>
      </form>
    </div>
  );
}

export default AppointmentForm;
