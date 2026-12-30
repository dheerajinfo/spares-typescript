import React from "react";
import { cn } from "@/utils/cn";

type DrawerButtonProps =
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    children: React.ReactNode;
    className?: string;
  };

const DrawerButton = React.forwardRef<
  HTMLButtonElement,
  DrawerButtonProps
>(({ children, className, ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={cn("hover:bg-neutral-000", className)}
      {...props}
    >
      {children}
    </button>
  );
});

DrawerButton.displayName = "DrawerButton";

export default DrawerButton;