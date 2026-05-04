function Button({ variant = "primary", as: Component = "button", className = "", children, ...props }) {
  const classes = variant === "secondary" ? "btn-secondary" : "btn-primary";
  return (
    <Component className={`${classes} ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
}

export default Button;
