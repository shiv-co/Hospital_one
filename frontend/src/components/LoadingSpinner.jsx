function LoadingSpinner({ label = "Loading", className = "h-5 w-5" }) {
  return (
    <span className="inline-flex items-center gap-2">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`animate-spin text-current ${className}`}
        fill="none"
      >
        <circle cx="12" cy="12" r="9" className="opacity-20" stroke="currentColor" strokeWidth="3" />
        <path
          d="M21 12a9 9 0 0 0-9-9"
          className="opacity-90"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </svg>
      <span>{label}</span>
    </span>
  );
}

export default LoadingSpinner;
