function StarRow() {
  return (
    <div className="flex gap-1 text-amber-400">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 transition-all duration-300 ease-in-out group-hover:scale-110">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.176 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 0 0 .951-.69l1.069-3.292Z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial }) {
  return (
    <article className="card-shell group min-w-[280px] sm:min-w-0">
      <StarRow />
      <p className="mt-5 text-sm text-gray-600 leading-relaxed">"{testimonial.review}"</p>
      <div className="mt-6 border-t border-slate-100 pt-5">
        <p className="text-lg font-semibold text-ink">{testimonial.name}</p>
        <p className="mt-1 text-sm text-gray-600">Patient review</p>
      </div>
    </article>
  );
}

export default TestimonialCard;
