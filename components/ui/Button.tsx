import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "inverted" | "outlined" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary-container text-on-primary hover:brightness-110 shadow-sm",
  secondary:
    "bg-surface-container-high text-on-surface hover:bg-surface-container-highest",
  inverted: "bg-inverse-surface text-inverse-on-surface hover:opacity-90",
  outlined:
    "border border-outline-variant text-on-surface hover:bg-surface-container-low bg-transparent",
  ghost: "text-on-surface-variant hover:bg-surface-container-low bg-transparent",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-8 px-3 text-sm gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center rounded-md font-medium transition-colors duration-150 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-background ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export default Button;
