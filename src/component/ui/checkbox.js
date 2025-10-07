import React from "react";
import { cn } from "../lib/utils";

export const Checkbox = React.forwardRef(
  ({ className, checked, onCheckedChange, id, ...props }, ref) => {
    const handleChange = (e) => {
      onCheckedChange?.(e.target.checked);
    };

    return (
      <input
        ref={ref}
        type="checkbox"
        id={id}
        checked={checked}
        onChange={handleChange}
        className={cn(
          "h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:opacity-50",
          className
        )}
        {...props}
      />
    );
  }
);

Checkbox.displayName = "Checkbox";
