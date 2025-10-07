import React from "react";
import { cn } from "../lib/utils";

// Define different styles for variants and sizes
const variants = {
  default: "bg-blue-500 text-white hover:bg-blue-600",
  outline:
    "border border-gray-300 text-gray-700 bg-transparent hover:bg-gray-50",
  ghost: "bg-transparent hover:bg-gray-100 text-gray-700",
};

const sizes = {
  default: "h-10 px-4 py-2",
  sm: "h-8 px-3 text-sm",
  lg: "h-12 px-6 text-base",
};

export const Button = React.forwardRef(
  ({ className, variant = "default", size = "default", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-md font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
        "disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
);

Button.displayName = "Button";
