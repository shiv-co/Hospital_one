import { Activity, Baby, HeartPulse, Microscope, ShieldPlus, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../components/Card";
import Footer from "../components/Footer";
import FloatingWhatsAppButton from "../components/FloatingWhatsAppButton";
import Navbar from "../components/Navbar";
import PageCta from "../components/PageCta";
import PageHero from "../components/PageHero";
import SectionWrapper from "../components/SectionWrapper";
import doctorImage from "../images/doctor_images.avif";
import otImage from "../images/ot_images.avif";
import bedImage from "../images/clinic_hospital_bed.avif";

const services = [
  {
    icon: Stethoscope,
    image: doctorImage,
    title: "General Consultation",
    description: "Comprehensive consultations for everyday symptoms, preventive screening, and next-step treatment planning.",
  },
  {
    icon: Activity,
    image: otImage,
    title: "Chronic Care Management",
    description: "Long-term support for diabetes, hypertension, thyroid concerns, and ongoing wellness monitoring.",
  },
  {
    icon: HeartPulse,
    image: bedImage,
    title: "Women's Health",
    description: "Compassionate care pathways for hormonal health, routine concerns, and preventive checkups.",
  },
  {
    icon: Baby,
    image: doctorImage,
    title: "Child Wellness",
    description: "Family-friendly support for growth monitoring, vaccinations, nutrition guidance, and follow-up care.",
  },
  {
    icon: Microscope,
    image: otImage,
    title: "Diagnostics Review",
    description: "Clear interpretation of reports with guidance on treatment, referrals, and lifestyle recommendations.",
  },
  {
    icon: ShieldPlus,
    image: bedImage,
    title: "Preventive Programs",
    description: "Wellness packages focused on early detection, healthy routines, and stronger long-term outcomes.",
  },
];

function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Services"
          title="Healthcare services presented like a polished, production-grade product experience"
          description="The services interface is designed to be easy to scan, trust-building, and conversion-focused while still feeling premium and medically credible."
        />

        <SectionWrapper
          eyebrow="Service Catalog"
          title="Modern service cards that balance clarity, confidence, and visual polish"
          description="Each service combines iconography, supportive imagery, and clean copy so patients can make decisions faster."
          contentClassName="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {services.map((service) => (
            <Card key={service.title} className="group overflow-hidden p-5 hover:scale-105">
              <div className="rounded-2xl bg-gradient-to-br from-blue-50 via-white to-blue-100 p-4">
                <img
                  src={service.image}
                  alt={service.title}
                  className="mx-auto h-40 w-full max-w-[240px] rounded-2xl object-contain shadow-xl"
                />
              </div>
              <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-primary transition-all duration-300 group-hover:bg-blue-100">
                <service.icon className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-2xl font-semibold">{service.title}</h2>
              <p className="mt-3 text-gray-600 leading-relaxed">{service.description}</p>
            </Card>
          ))}
        </SectionWrapper>

        <section className="pb-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-10 text-center text-white shadow-lg shadow-blue-300/30 transition-all duration-300 hover:shadow-xl">
              <h3 className="text-2xl font-semibold">Need help choosing the right service?</h3>
              <p className="mt-3 text-base leading-8 text-blue-100">
                Book an appointment and our team will guide you to the most appropriate care path quickly.
              </p>
              <Link
                to="/appointment"
                className="mt-6 inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3 font-semibold text-blue-700 shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </section>

        <PageCta />
      </main>
      <FloatingWhatsAppButton />
      <Footer />
    </div>
  );
}

export default ServicesPage;
