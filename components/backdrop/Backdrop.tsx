import React from "react";
import { cn } from "@/utils/cn";

interface BackdropProps {
  className?: string;
}

function Backdrop({ className }: BackdropProps) {
  return (
    <div
      className={cn(
        "fixed inset-0 bg-neutral-000/70 backdrop-blur-sm z-40",
        className
      )}
    />
  );
}

export default Backdrop;