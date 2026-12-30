import { type ReactNode } from "react";
import { cn } from "@/utils/cn";

type ClusterProps = {
  children: ReactNode;
  className?: string; 
}; 


function Cluster({children, className}: ClusterProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-row flex-wrap items-center gap-8",
        className
      )}
    >
      {children}
    </div>
  );
}

export default Cluster;