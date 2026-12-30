import { cn } from "@/utils/cn";

type PaginationEllipsisProps = {
  className?: string;
};

function PaginationEllipsis({ className }: PaginationEllipsisProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-9 min-w-7 items-center justify-center text-sm text-neutral-400",
        className,
      )}
    >
      ...
    </span>
  );
}

export default PaginationEllipsis;
