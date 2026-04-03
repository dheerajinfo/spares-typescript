import { cn } from "@/utils/cn";

interface BreadcrumbListProps
  extends React.HTMLAttributes<HTMLOListElement> {
    className?: string;
  }

function BreadcrumbList({ className, ...props }: BreadcrumbListProps) {
  return (
    <ol
      className={cn("flex flex-wrap items-center", className)}
      {...props}
    />
  )
}

export default BreadcrumbList;