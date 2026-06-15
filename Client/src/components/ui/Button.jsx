const VARIANTS = {
  primary:
    "bg-primary text-white hover:bg-primary-hover shadow-sm shadow-primary/30",
  secondary:
    "bg-white text-ink border border-border hover:border-primary/40 hover:text-primary",
  ghost: "bg-transparent text-ink hover:text-primary",
};

const SIZES = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-sm",
};

const Button = ({
  as = "button",
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) => {
  const Component = as;
  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 active:scale-[0.98] ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Button;
