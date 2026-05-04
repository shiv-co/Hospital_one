function Card({ as: Component = "div", className = "", children, ...props }) {
  return (
    <Component
      className={`card-shell ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export default Card;
