import { Link } from "react-router-dom";
import logo from "../assets/stethoscope_logo.png";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Appointment", to: "/appointment" },
  { label: "Contact", to: "/contact" },
];

const serviceLinks = ["General Checkup", "Pediatrics", "Diagnostics", "Vaccination"];

function SocialIcon({ children, label }) {
  return (
    <a
      href="/"
      aria-label={label}
      onClick={(event) => event.preventDefault()}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slategray transition hover:border-primary hover:text-primary"
    >
      {children}
    </a>
  );
}

function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-cloud">
      <div className="section-shell grid gap-12 py-14 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Clinic Logo" className="h-8 w-auto object-contain" />
            <div>
              <p className="text-base font-semibold text-ink">CareNest Clinic</p>
              <p className="text-sm text-slategray">Compassionate modern healthcare</p>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-7 text-slategray">
            A premium neighborhood clinic designed around comfort, trust, and easy access to family care.
          </p>
          <div className="flex gap-3">
            <SocialIcon label="Instagram">
              <span className="text-sm font-semibold">IG</span>
            </SocialIcon>
            <SocialIcon label="Facebook">
              <span className="text-sm font-semibold">FB</span>
            </SocialIcon>
            <SocialIcon label="LinkedIn">
              <span className="text-sm font-semibold">IN</span>
            </SocialIcon>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-ink">Quick Links</h3>
          <div className="mt-5 flex flex-col gap-4">
            {quickLinks.map((item) => (
              <Link key={item.label} to={item.to} className="text-sm text-slategray transition hover:text-primary">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-ink">Services</h3>
          <div className="mt-5 flex flex-col gap-4">
            {serviceLinks.map((item) => (
              <Link key={item} to="/services" className="text-sm text-slategray transition hover:text-primary">
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-ink">Contact</h3>
          <div className="mt-5 space-y-4 text-sm leading-7 text-slategray">
            <p>Lucknow, Uttar Pradesh, India</p>
            <p>+91 98765 43210</p>
            <p>Mon - Sat, 8:00 AM - 8:00 PM</p>
            <p>care@carenestclinic.com</p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="section-shell flex flex-col gap-3 py-6 text-sm text-slategray sm:flex-row sm:items-center sm:justify-between">
          <a href="/tpindia.in" target="_blank" rel="noopener noreferrer" className="text-sm text-slategray transition hover:text-primary">
            (c) 2026 TP India Network . All rights reserved.
          </a>
          <p>Designed for patient trust, clarity, and easy booking.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
