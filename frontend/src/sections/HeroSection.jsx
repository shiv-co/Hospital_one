import { motion } from "framer-motion";
import { BadgeCheck, Clock3, PhoneCall, ShieldCheck, Star, Stethoscope, Users } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "../images/doctor_images.avif";
import Button from "../components/Button";
import FloatingCard from "../components/FloatingCard";

const trustBadges = [
  { icon: ShieldCheck, label: "Verified Doctors" },
  { icon: BadgeCheck, label: "Trusted by 5000+ Patients" },
  { icon: Clock3, label: "Quick Response Support" },
];

function DoctorIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 32 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-xl lg:max-w-2xl"
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-[320px] w-[320px] rounded-full bg-blue-400/25 blur-3xl" />
      </div>

      <div className="absolute left-1/2 top-10 h-[82%] w-[82%] -translate-x-1/2 rounded-[2rem] bg-white/40 shadow-lg backdrop-blur-md" />
      <div className="absolute left-1/2 top-14 h-[82%] w-[82%] -translate-x-1/2 rounded-[2rem] bg-blue-50/60 shadow-md backdrop-blur-md" />

      <div className="relative z-10 rounded-[2rem] border border-white/70 bg-white/80 p-4 shadow-2xl shadow-blue-100/70 backdrop-blur-xl">
        <div className="rounded-[1.75rem] bg-gradient-to-br from-white via-blue-50/70 to-white p-6 shadow-inner">
          <div className="relative flex justify-center">
            <div className="absolute h-72 w-72 rounded-full bg-blue-300/20 blur-2xl" />
            <img
              src={heroImage}
              alt="Doctor at clinic"
              loading="lazy"
              className="relative z-10 h-auto w-full max-w-md rounded-2xl object-contain shadow-xl lg:max-w-lg"
            />
          </div>
        </div>

        <div className="hidden lg:block">
          <FloatingCard icon={<Star className="h-5 w-5" />} title="4.9 Average Rating" className="absolute -left-10 top-12" />
          <FloatingCard icon={<Stethoscope className="h-5 w-5" />} title="10+ Years Experience" className="animate-float-delay absolute -left-6 top-1/2 -translate-y-1/2" />
          <FloatingCard icon={<Users className="h-5 w-5" />} title="18k+ Patients Served" className="absolute -right-10 bottom-12" />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 lg:hidden">
        <FloatingCard icon={<Star className="h-5 w-5" />} title="4.9 Rating" />
        <FloatingCard icon={<Stethoscope className="h-5 w-5" />} title="10+ Years" />
        <FloatingCard icon={<Users className="h-5 w-5" />} title="18k+ Patients" />
      </div>
    </motion.div>
  );
}

function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.14),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(219,234,254,0.95),transparent_28%)]" />
      <div className="relative max-w-7xl mx-auto px-4 py-16 lg:py-20">
        <div className="flex flex-col items-center gap-12 lg:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="w-full lg:w-1/2"
          >
            <span className="section-kicker border-white/80 bg-white/85 shadow-sm">
              Premium Minimal Care
            </span>
            <h1 className="mt-6 max-w-2xl text-4xl font-bold tracking-tight text-gray-900 lg:text-5xl">
              Trusted care for every family stage with a modern clinic experience
            </h1>
            <p className="mt-6 max-w-xl text-gray-600 leading-relaxed sm:text-lg">
              Expert doctors, premium facilities, and compassionate support in one seamless healthcare journey built to
              reduce stress and build confidence from the first interaction.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button as={Link} to="/appointment">
                Book Appointment
              </Button>
              <Button as="a" href="tel:+919876543210" variant="secondary">
                <PhoneCall className="h-4 w-4" />
                Call Now
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 text-sm text-gray-600">
              {trustBadges.map((badge, index) => (
                <span
                  key={badge.label}
                  className={`inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/85 px-4 py-2 shadow-sm backdrop-blur ${index === 1 ? "animate-float-delay" : "animate-float-slow"}`}
                >
                  <badge.icon className="h-4 w-4 text-blue-600" />
                  <span>{badge.label}</span>
                </span>
              ))}
            </div>
          </motion.div>

          <div className="w-full lg:w-1/2">
            <DoctorIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
