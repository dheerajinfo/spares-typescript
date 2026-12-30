import { type ReactNode } from "react";
import MoreIcon from "@/icons/MoreIcon";

interface MessageMenuProps {
  items: {
    label: string;
    onClick: () => void;
    icon?: ReactNode;
  }[];
}

function MessageMenu({ items }: MessageMenuProps) {
  return (
    <details className="relative">
      <summary className="list-none appearance-none cursor-pointer rounded-lg px-2 py-1.5 text-xs text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 [&::-webkit-details-marker]:hidden">
        <MoreIcon size="14px" />
      </summary>

      <div className="absolute right-0 top-full z-20 mt-2 min-w-40 rounded-xl border border-neutral-200 bg-white p-1 shadow-lg">
        {items.map((item, index) => (
          <button
            key={index}
            type="button"
            onClick={item.onClick}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-100 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>
    </details>
  );
}

export default MessageMenu;
