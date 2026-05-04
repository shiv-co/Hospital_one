import { PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "./Button";
import Reveal from "./Reveal";

function PageCta() {
  return (
    <section className="pb-16 lg:pb-20">
      <div className="container-shell">
        <Reveal className="rounded-2xl bg-blue-600 px-8 py-10 text-center text-white shadow-lg shadow-blue-300/40 transition-all duration-300 hover:shadow-xl">
          <h2 className="text-3xl font-semibold tracking-tight">Ready to take care of your health?</h2>
          <p className="mt-3 text-base leading-8 text-blue-100">
            Book a guided consultation with a calm, modern clinic experience designed around clarity and trust.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button as={Link} to="/appointment" className="bg-white !text-blue-700 hover:!bg-blue-50">
              Book Appointment
            </Button>
            <Button as="a" href="tel:+919876543210" variant="secondary" className="border-white bg-white/10 !text-white hover:!bg-white/20">
              <PhoneCall className="h-4 w-4" />
              Call Now
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default PageCta;
