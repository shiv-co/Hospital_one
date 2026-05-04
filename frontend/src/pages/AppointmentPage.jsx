import { CircleCheckBig, Clock3, PhoneCall, ShieldCheck } from "lucide-react";
import Card from "../components/Card";
import Footer from "../components/Footer";
import FloatingWhatsAppButton from "../components/FloatingWhatsAppButton";
import Navbar from "../components/Navbar";
import AppointmentForm from "../components/AppointmentForm";
import PageCta from "../components/PageCta";
import PageHero from "../components/PageHero";
import SectionWrapper from "../components/SectionWrapper";
import corridorImage from "../images/hospital_corridor.avif";

function AppointmentPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Appointments"
          title="Book care through a smooth, premium healthcare booking flow"
          description="This page is designed to reduce hesitation, surface trust quickly, and make appointment requests feel simple on both desktop and mobile."
        />

        <SectionWrapper
          eyebrow="Reserve Your Visit"
          title="Clear form flow on the left, supportive trust content on the right"
          description="A production-ready appointment experience should help patients complete the form quickly while still feeling supported."
          contentClassName="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]"
        >
          <div>
            <AppointmentForm />
          </div>

          <div className="space-y-6">
            <Card className="p-6 hover:scale-[1.02]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-primary">
                <Clock3 className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-2xl font-semibold">Clinic Timings</h2>
              <div className="mt-4 space-y-3 text-gray-600 leading-relaxed">
                <p>Monday - Saturday: 8:00 AM - 8:00 PM</p>
                <p>Sunday: Emergency callback support only</p>
                <p>Same-day appointments are available based on doctor schedule.</p>
              </div>
            </Card>

            <Card className="p-6 hover:scale-[1.02]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-primary">
                <PhoneCall className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-2xl font-semibold">Emergency Contact</h2>
              <div className="mt-4 space-y-3 text-gray-600 leading-relaxed">
                <p>+91 98765 43210</p>
                <p>care@carenestclinic.com</p>
                <p>Lucknow, Uttar Pradesh, India</p>
              </div>
            </Card>

            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6 shadow-sm transition-all duration-300 hover:shadow-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow-sm">
                <CircleCheckBig className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-2xl font-semibold text-emerald-800">Success Message UI</h2>
              <p className="mt-3 text-emerald-700 leading-relaxed">
                After a successful submission, the form clearly confirms the request so patients know the booking has
                been recorded and is moving forward.
              </p>
            </div>

            <Card className="overflow-hidden p-4 hover:scale-[1.01]">
              <img
                src={corridorImage}
                alt="Clinic waiting and corridor area"
                className="mx-auto h-auto w-full max-w-md rounded-2xl object-contain shadow-xl"
              />
              <div className="mt-5 flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Why patients trust this flow</h3>
                  <p className="mt-2 text-gray-600 leading-relaxed">
                    Clean layout, strong focus states, fast loading states, and clear messaging make the booking
                    journey feel professional and low-stress.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </SectionWrapper>

        <PageCta />
      </main>
      <FloatingWhatsAppButton />
      <Footer />
    </div>
  );
}

export default AppointmentPage;
