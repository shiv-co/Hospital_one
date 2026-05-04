const features = [
  {
    title: "Experienced Doctors",
    description: "Skilled clinicians focused on clear answers and confident treatment planning.",
  },
  {
    title: "Modern Equipment",
    description: "Up-to-date tools and diagnostics to support efficient, dependable care.",
  },
  {
    title: "Clean Clinic",
    description: "A calming, hygienic environment designed to put patients at ease immediately.",
  },
  {
    title: "Patient-first Care",
    description: "Appointments that respect your time, comfort, and long-term health goals.",
  },
];

function FeatureIcon() {
  return (
    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-primary">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
        <path strokeLinecap="round" d="m5 12 5 5L20 7" />
      </svg>
    </span>
  );
}

function WhyChooseUsSection() {
  return (
    <section className="section-spacing">
      <div className="section-shell">
        <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
          Why Choose Us
        </span>
        <h2 className="section-heading mt-6">Designed to feel reassuring from arrival to aftercare</h2>
        <p className="section-copy">
          Every detail of the clinic experience is shaped around comfort, professionalism, and clarity for patients and
          families.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <article key={feature.title} className="glass-card p-6">
              <FeatureIcon />
              <h3 className="mt-5 text-xl font-semibold text-ink">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slategray">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsSection;
