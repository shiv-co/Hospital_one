const indicators = [
  { icon: "★", value: "4.8 Google Rating", note: "Trusted by local families" },
  { icon: "⚕", value: "10+ Years Experience", note: "Seasoned clinical leadership" },
  { icon: "👥", value: "5000+ Patients Treated", note: "Reliable continuity of care" },
];

function TrustIndicators() {
  return (
    <section className="section-shell -mt-4 pb-8 sm:pb-10">
      <div className="grid gap-4 md:grid-cols-3">
        {indicators.map((item) => (
          <article
            key={item.value}
            className="glass-card flex items-start gap-4 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-soft"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-xl text-primary">
              {item.icon}
            </span>
            <div>
              <h3 className="text-lg font-semibold text-ink">{item.value}</h3>
              <p className="mt-2 text-sm leading-7 text-slategray">{item.note}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default TrustIndicators;
