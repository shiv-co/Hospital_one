import { useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Card from "../components/Card";
import Footer from "../components/Footer";
import FloatingWhatsAppButton from "../components/FloatingWhatsAppButton";
import Input from "../components/Input";
import Navbar from "../components/Navbar";
import PageCta from "../components/PageCta";
import PageHero from "../components/PageHero";
import SectionWrapper from "../components/SectionWrapper";

const contactCards = [
  { icon: MapPin, title: "Address", value: "Lucknow, Uttar Pradesh, India" },
  { icon: Phone, title: "Phone", value: "+91 98765 43210" },
  { icon: Mail, title: "Email", value: "care@carenestclinic.com" },
  { icon: Clock, title: "Timing", value: "Mon - Sat, 8:00 AM - 8:00 PM" },
];

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Contact"
          title="Find answers quickly through a clean, reassuring contact experience"
          description="Patients under pressure need quick access to contact information, a simple form, and enough visual trust to feel confident reaching out."
        />

        <SectionWrapper
          eyebrow="Connect With Us"
          title="Contact cards, map support, and a form that feels easy to finish"
          description="The page is structured to answer practical questions fast while keeping the main action obvious and user-friendly."
          contentClassName="mt-10 grid lg:grid-cols-2 gap-10"
        >
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 ease-in-out hover:shadow-xl sm:p-8"
          >
            <h2 className="text-2xl lg:text-3xl font-semibold">Send a message</h2>
            <div className="mt-6 grid gap-5">
              <Input id="contact-name" label="Name" type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" required />
              <Input id="contact-email" label="Email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your email" required />
              <Input
                id="contact-message"
                label="Message"
                as="textarea"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="min-h-[180px] resize-none"
                placeholder="How can we help?"
                required
              />

              {submitted && (
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-700">
                  Your message has been received. Our team will contact you shortly.
                </div>
              )}

              <button type="submit" className="btn-primary">
                Send Message
              </button>
            </div>
          </form>

          <div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              {contactCards.map((card) => (
                <Card key={card.title} className="group">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-primary transition-all duration-300 ease-in-out group-hover:scale-105">
                    <card.icon className="h-6 w-6" />
                  </div>
                  <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-primary">{card.title}</p>
                  <p className="mt-4 text-sm text-gray-600 leading-relaxed">{card.value}</p>
                </Card>
              ))}
            </div>

            <Card className="overflow-hidden">
              <div>
                <h2 className="text-2xl lg:text-3xl font-semibold">Visit us in Lucknow</h2>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  Find us easily and plan your visit with confidence using the live Lucknow map below.
                </p>
              </div>
              <div className="mt-6 overflow-hidden rounded-2xl">
                <iframe
                  src="https://maps.google.com/maps?q=Lucknow%2C%20Uttar%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-80 rounded-2xl border border-gray-200 shadow-sm"
                  loading="lazy"
                  title="Lucknow clinic map"
                />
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

export default ContactPage;
