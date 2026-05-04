function Input({ label, id, error, as = "input", className = "", ...props }) {
  const Component = as;
  return (
    <label htmlFor={id} className="grid gap-2 text-sm font-medium text-gray-900">
      {label}
      <Component
        id={id}
        className={`input-field ${error ? "border-red-300 focus:ring-red-400" : ""} ${className}`.trim()}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error ? (
        <span id={`${id}-error`} className="text-xs text-red-600">
          {error}
        </span>
      ) : null}
    </label>
  );
}

export default Input;
