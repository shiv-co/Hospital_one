import doctorImage from "../assets/images/female_doctor_iamge.avif";

function DoctorSection() {
  return (
    <section id="about" className="section-spacing">
      <div className="section-shell flex max-w-7xl flex-col items-center gap-10 lg:flex-row">
        <div className="flex w-full justify-center lg:w-1/2">
          <div className="glass-card overflow-hidden p-4 sm:p-6">
            <div className="flex items-center justify-center rounded-[2rem] bg-gradient-to-b from-blue-50 via-white to-skysoft p-4">
              <div className="flex items-center justify-center rounded-[1.75rem] bg-white p-4 shadow-lg">
                <picture className="flex items-center justify-center">
                  <source srcSet={doctorImage} type="image/avif" />
                  <img
                    src={doctorImage}
                    alt="Doctor"
                    loading="lazy"
                    className="mx-auto w-full h-auto object-contain max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl rounded-2xl shadow-lg transition-transform duration-300 hover:scale-105"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
            Meet Your Doctor
          </span>
          <h2 className="section-heading mt-6">Experienced care grounded in calm communication</h2>
          <p className="section-copy">
            Dr. Ananya Sen, MBBS, MD, has spent over a decade helping families make confident health decisions with
            clear explanations, preventive guidance, and attentive follow-up.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="glass-card p-5">
              <p className="text-sm text-slategray">Doctor Name</p>
              <p className="mt-2 text-lg font-semibold text-ink">Dr. Ananya Sen</p>
            </div>
            <div className="glass-card p-5">
              <p className="text-sm text-slategray">Qualification</p>
              <p className="mt-2 text-lg font-semibold text-ink">MBBS, MD (Internal Medicine)</p>
            </div>
            <div className="glass-card p-5">
              <p className="text-sm text-slategray">Experience</p>
              <p className="mt-2 text-lg font-semibold text-ink">12+ years of clinical practice</p>
            </div>
            <div className="glass-card p-5">
              <p className="text-sm text-slategray">Approach</p>
              <p className="mt-2 text-lg font-semibold text-ink">Patient-first, evidence-led care</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DoctorSection;
