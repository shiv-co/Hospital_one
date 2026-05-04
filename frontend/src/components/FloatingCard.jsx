function FloatingCard({ icon, title, className = "" }) {
  return (
    <div
      className={`animate-float rounded-2xl border border-white/80 bg-white/85 px-4 py-3 text-sm shadow-lg shadow-blue-100/60 backdrop-blur-xl ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-primary shadow-sm">
          {icon}
        </span>
        <span className="font-medium text-gray-700">{title}</span>
      </div>
    </div>
  );
}

export default FloatingCard;
