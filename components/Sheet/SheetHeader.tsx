import { cn } from "@/utils/cn";

type SheetHeaderProps = {
  title?: string;
  description?: string;
  onClose?: () => void;
  className?: string;
};

function SheetHeader({
  title = "Sheet Title",
  description,
  onClose,
  className,
}: SheetHeaderProps) {


  const closeIcon = (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 4L10 10M4 10L10 4" stroke="black" stroke-width="1.5" stroke-linecap="round"/>
    </svg>   
  );

  return (
    <div
      className={cn(
        "flex items-start justify-between px-4 py-8",
        className
      )}
    >
      <div className="flex flex-col gap-1">
        <h3 className="text-xl font-bold">{title}</h3>
        {description && (
          <p className="text-sm text-neutral-500">
            {description}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={onClose}
        className="rounded-md p-2 hover:bg-neutral-100 focus-visible:ring-2 focus-visible:ring-neutral-300 cursor-pointer"
        aria-label="Close sheet"
      >
        {closeIcon}
      </button>
    </div>
  );
}

export default SheetHeader;