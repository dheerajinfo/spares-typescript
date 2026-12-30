import { type ReactNode } from "react";
import { cn } from "@/utils/cn";
import Placeholdericon from "@/icons/Placeholdericon";

interface MessageScrollerHeaderProps {
  Headertitle: string;
  Headerdescription?: string;
  icon?: ReactNode;
  onClick?: () => void;
  className?: string;
}

function MessageScrollerHeader({
  Headertitle,
  Headerdescription,
  icon,
  onClick,
  className,
}: MessageScrollerHeaderProps) {
  return (
    <div className={cn("flex items-center justify-between gap-3", className)}>
      <div>
        <h3 className="text-sm font-medium text-neutral-900">{Headertitle}</h3>

        {Headerdescription && (
          <p className="mt-1 text-xs text-neutral-500">{Headerdescription}</p>
        )}
      </div>

      {onClick && (
        <button
          type="button"
          onClick={onClick}
          className="rounded-md p-2 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
        >
          {icon ?? <Placeholdericon />}
        </button>
      )}
    </div>
  );
}

export default MessageScrollerHeader;
