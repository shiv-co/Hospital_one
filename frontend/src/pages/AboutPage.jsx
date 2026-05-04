import { HeartPulse, ShieldCheck, Sparkles, Stethoscope, Trophy, Users } from "lucide-react";
import Card from "../components/Card";
import Footer from "../components/Footer";
import FloatingWhatsAppButton from "../components/FloatingWhatsAppButton";
import Navbar from "../components/Navbar";
import PageCta from "../components/PageCta";
import PageHero from "../components/PageHero";
import SectionWrapper from "../components/SectionWrapper";
import doctorImage from "../images/doctor_images.avif";
import clinicImage from "../images/hospital_corridor.avif";

const values = [
  {
    icon: HeartPulse,
    title: "Compassionate Care",
    description: "Every patient journey is designed to feel calm, personal, and clearly guided from start to finish.",
  },
  {
    icon: ShieldCheck,
    title: "Clinical Trust",
    description: "We combine modern diagnostics with evidence-led consultations that build confidence quickly.",
  },
  {
    icon: Sparkles,
    title: "Premium Experience",
    description: "From booking flow to visit experience, the interface stays minimal, elegant, and reassuring.",
  },
];

const stats = [
  { icon: Stethoscope, value: "12+", label: "Years Experience" },
  { icon: Users, value: "18k+", label: "Patients Served" },
  { icon: Trophy, value: "98%", label: "Success Rate" },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageHero
          eyebrow="About CareNest"
          title="A premium clinic experience built on trust, clarity, and human-centered care"
          description="We combine experienced doctors, thoughtful spaces, and a minimal modern healthcare experience that helps patients feel informed and reassured."
        />

        <SectionWrapper
          eyebrow="Doctor Profile"
          title="Meet the physician leading a more confident care experience"
          description="Our doctor profile balances trust-building storytelling with a polished product layout that feels credible and easy to scan."
          contentClassName="mt-10 grid gap-8 lg:grid-cols-[0.92fr_1.08fr]"
        >
          <Card className="overflow-hidden bg-gradient-to-br from-white via-blue-50/60 to-white p-5 hover:scale-[1.01]">
            <img
              src={doctorImage}
              alt="Clinic doctor"
              className="mx-auto h-auto w-full max-w-md rounded-2xl object-contain shadow-xl"
            />
          </Card>

          <div className="space-y-6">
            <div>
              <span className="section-kicker">Lead Physician</span>
              <h2 className="mt-6 text-2xl lg:text-3xl font-semibold">Dr. Ananya Sen, MBBS, MD</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Internal medicine specialist with deep experience in preventive care, chronic condition support, and
                family health planning. Her consultation style is designed to reduce uncertainty and help patients take
                the next step with confidence.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="p-5 hover:scale-[1.02]">
                <p className="text-sm text-gray-500">Experience</p>
                <p className="mt-2 text-lg font-semibold">12+ years in active practice</p>
              </Card>
              <Card className="p-5 hover:scale-[1.02]">
                <p className="text-sm text-gray-500">Specialization</p>
                <p className="mt-2 text-lg font-semibold">Family medicine and internal care</p>
              </Card>
              <Card className="p-5 hover:scale-[1.02]">
                <p className="text-sm text-gray-500">Consult Style</p>
                <p className="mt-2 text-lg font-semibold">Calm, clear, and collaborative</p>
              </Card>
              <Card className="p-5 hover:scale-[1.02]">
                <p className="text-sm text-gray-500">Care Promise</p>
                <p className="mt-2 text-lg font-semibold">Evidence-led guidance with empathy</p>
              </Card>
            </div>
          </div>
        </SectionWrapper>

        <SectionWrapper
          eyebrow="Our Story"
          title="A modern clinic environment designed to make healthcare feel easier"
          className="bg-blue-50"
          contentClassName="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]"
        >
          <div className="space-y-5">
            <p className="text-gray-600 leading-relaxed">
              CareNest Clinic was created around one idea: healthcare should feel premium, intuitive, and genuinely
              supportive. Patients often arrive under stress, so every part of the journey is designed to simplify
              decisions, reduce friction, and communicate trust instantly.
            </p>
            <p className="text-gray-600 leading-relaxed">
              That philosophy shapes both the physical clinic and the digital experience. From appointment requests to
              visit preparation and follow-up, we focus on clarity, speed, and reassurance.
            </p>
          </div>

          <Card className="overflow-hidden p-4 hover:scale-[1.01]">
            <img
              src={clinicImage}
              alt="Clinic corridor"
              className="mx-auto h-auto w-full max-w-lg rounded-2xl object-contain shadow-xl"
            />
          </Card>
        </SectionWrapper>

        <SectionWrapper
          eyebrow="Mission & Values"
          title="Principles that shape how the platform and clinic experience work together"
          description="The UI and the care model are both built to improve readability, speed up decisions, and create immediate trust."
          contentClassName="mt-10 grid gap-6 md:grid-cols-3"
        >
          {values.map((value) => (
            <Card key={value.title} className="p-6 hover:scale-105">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-primary">
                <value.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold">{value.title}</h3>
              <p className="mt-3 text-gray-600 leading-relaxed">{value.description}</p>
            </Card>
          ))}
        </SectionWrapper>

        <SectionWrapper
          eyebrow="Performance"
          title="Trust-building metrics that patients understand at a glance"
          contentClassName="mt-10 grid gap-6 sm:grid-cols-3"
        >
          {stats.map((stat) => (
            <Card key={stat.label} className="p-6 text-center hover:scale-105">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-primary">
                <stat.icon className="h-6 w-6" />
              </div>
              <p className="mt-5 text-4xl font-bold text-gray-900">{stat.value}</p>
              <p className="mt-2 text-gray-600 leading-relaxed">{stat.label}</p>
            </Card>
          ))}
        </SectionWrapper>

        <PageCta />
      </main>
      <FloatingWhatsAppButton />
      <Footer />
    </div>
  );
}

export default AboutPage;
