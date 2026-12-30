import { useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";

export type TraceLineStatus =
  | "pending"
  | "running"
  | "complete"
  | "error"
  | "info"
  | "default";

export type TraceLineProps = {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  status?: TraceLineStatus;
  children?: ReactNode;
  defaultOpen?: boolean;
  href?: string;
  onClick?: () => void;
  className?: string;
};

const statusStyles: Record<TraceLineStatus, string> = {
  default: "text-neutral-500",
  pending: "text-neutral-400",
  running: "text-neutral-700",
  complete: "text-neutral-900",
  error: "text-red-600",
  info: "text-neutral-600",
};

const dotStyles: Record<TraceLineStatus, string> = {
  default: "bg-neutral-300",
  pending: "bg-neutral-300",
  running: "bg-neutral-700",
  complete: "bg-neutral-900",
  error: "bg-red-500",
  info: "bg-neutral-500",
};

function DefaultIcon({ status = "default" }: { status?: TraceLineStatus }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "mt-1.5 block h-2 w-2 shrink-0 rounded-full",
        dotStyles[status],
      )}
    />
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={cn(
        "shrink-0 transition-transform duration-200",
        open ? "rotate-90" : "rotate-0",
      )}
    >
      <path
        d="M4.5 2.5L7.5 6L4.5 9.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TraceLine({
  icon,
  title,
  description,
  status = "default",
  children,
  defaultOpen = false,
  href,
  onClick,
  className,
}: TraceLineProps) {
  const [open, setOpen] = useState(defaultOpen);
  const expandable = children !== undefined && children !== null;
  const interactive = expandable || !!href || !!onClick;

  const handleClick = () => {
    if (expandable) {
      setOpen((v) => !v);
      return;
    }
    onClick?.();
  };

  const titleNode =
    href && !expandable ? (
      <a
        href={href}
        className="underline-offset-2 hover:underline"
        onClick={onClick}
      >
        {title}
      </a>
    ) : (
      <span>{title}</span>
    );

  const headerContent = (
    <>
      <span
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center",
          statusStyles[status],
        )}
      >
        {icon ?? <DefaultIcon status={status} />}
      </span>

      <span className="min-w-0 flex-1">
        <span
          className={cn(
            "block text-sm leading-6 font-medium",
            statusStyles[status],
          )}
        >
          {titleNode}
        </span>
        {description ? (
          <span className="mt-0.5 block text-xs leading-5 text-neutral-500">
            {description}
          </span>
        ) : null}
      </span>

      <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center text-neutral-400">
        {expandable ? <Chevron open={open} /> : null}
      </span>
    </>
  );

  return (
    <div role="listitem" className={cn("w-full", className)}>
      {expandable ? (
        <button
          type="button"
          aria-expanded={open}
          onClick={handleClick}
          className="flex w-full items-start gap-3 rounded-sm px-2 py-2 text-left hover:bg-neutral-000"
        >
          {headerContent}
        </button>
      ) : interactive && !href ? (
        <button
          type="button"
          onClick={handleClick}
          className="flex w-full items-start gap-3 rounded-sm px-2 py-2 text-left hover:bg-neutral-000"
        >
          {headerContent}
        </button>
      ) : (
        <div
          className={cn(
            "flex w-full items-start gap-3 rounded-sm px-2 py-2",
            href && "hover:bg-neutral-000",
          )}
        >
          {headerContent}
        </div>
      )}

      {expandable && open ? (
        <div className="pr-2 pb-2 pl-10 text-sm leading-6 text-neutral-600">
          {children}
        </div>
      ) : null}
    </div>
  );
}

TraceLine.displayName = "TraceLine";

export default TraceLine;
