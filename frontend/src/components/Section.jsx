import Reveal from "./Reveal";

function Section({ eyebrow, title, description, children, className = "", contentClassName = "mt-10" }) {
  return (
    <section className={`section-space ${className}`.trim()}>
      <div className="container-shell">
        {(eyebrow || title || description) && (
          <Reveal>
            <div className="max-w-3xl">
              {eyebrow ? (
                <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-blue-700">
                  {eyebrow}
                </span>
              ) : null}
              {title ? <h2 className="mt-6 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">{title}</h2> : null}
              {description ? <p className="mt-4 text-base leading-8 text-gray-500 sm:text-lg">{description}</p> : null}
            </div>
          </Reveal>
        )}
        <Reveal className={contentClassName}>{children}</Reveal>
      </div>
    </section>
  );
}

export default Section;
