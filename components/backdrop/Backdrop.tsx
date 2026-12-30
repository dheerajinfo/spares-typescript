import React from "react";
import { cn } from "@/utils/cn";

interface BackdropProps {
  className?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

function Backdrop({ className, onClick }: BackdropProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "fixed inset-0 bg-neutral-000/70 backdrop-blur-none z-40",
        className
      )}
    />
  );
}

export default Backdrop;