import TestimonialCard from "../components/TestimonialCard";

const testimonials = [
  {
    name: "Riya Mukherjee",
    review: "The clinic felt calm and organized, and the doctor explained everything in a way that made me feel at ease.",
  },
  {
    name: "Arjun Das",
    review: "Booking was simple on my phone and the consultation started on time. It felt very professional throughout.",
  },
  {
    name: "Priya Sharma",
    review: "A beautifully maintained clinic with kind staff and thoughtful follow-up after the appointment.",
  },
];

function TestimonialsSection() {
  return (
    <section className="section-spacing">
      <div className="section-shell">
        <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
          Testimonials
        </span>
        <h2 className="section-heading mt-6">What patients appreciate most about the experience</h2>
        <p className="section-copy">Real patient-centered signals of trust, comfort, and consistency.</p>

        <div className="mt-10 flex gap-5 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
