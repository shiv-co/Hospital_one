function MapSection() {
  return (
    <section className="section-spacing pt-0">
      <div className="section-shell">
        <div className="glass-card overflow-hidden">
          <iframe
            title="Clinic location"
            src="https://maps.google.com/maps?q=Lucknow%2C%20Uttar%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="h-[320px] w-full border-0 sm:h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-3">
            <div>
              <p className="text-sm text-slategray">Clinic Address</p>
              <p className="mt-2 text-lg font-semibold text-ink">Lucknow, Uttar Pradesh, India</p>
            </div>
            <div>
              <p className="text-sm text-slategray">Phone Number</p>
              <a href="tel:+919876543210" className="mt-2 block text-lg font-semibold text-ink">
                +91 98765 43210
              </a>
            </div>
            <div>
              <p className="text-sm text-slategray">Opening Hours</p>
              <p className="mt-2 text-lg font-semibold text-ink">Mon - Sat, 8:00 AM - 8:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MapSection;
