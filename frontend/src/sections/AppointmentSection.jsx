import AppointmentForm from "../components/AppointmentForm";
import { useAuth } from "../contexts/AuthContext";

function AppointmentSection() {
  const { isAuthenticated, currentUser } = useAuth();

  return (
    <section id="appointment" className="section-spacing bg-cloud">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <span className="inline-flex rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary shadow-sm">
            Appointment
          </span>
          <h2 className="section-heading mt-6">Book a calm, convenient consultation</h2>
          <p className="section-copy">
            Mobile-friendly booking with a simple form, clear availability fields, and API wiring prepared for your
            backend appointment flow.
          </p>

          <div className="mt-8 space-y-4">
            <div className="glass-card rounded-2xl p-5">
              <p className="text-sm text-slategray">Consultation Hours</p>
              <p className="mt-2 text-lg font-semibold text-ink">Mon - Sat, 8:00 AM - 8:00 PM</p>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <p className="text-sm text-slategray">Same-day Help</p>
              <p className="mt-2 text-lg font-semibold text-ink">Call us for urgent slots and quick guidance</p>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <p className="text-sm text-slategray">Booking Status</p>
              <p className="mt-2 text-lg font-semibold text-ink">
                {isAuthenticated ? `Ready to book for ${currentUser?.name || "your patient account"}` : "Please login before booking"}
              </p>
            </div>
          </div>
        </div>

        <AppointmentForm />
      </div>
    </section>
  );
}

export default AppointmentSection;
