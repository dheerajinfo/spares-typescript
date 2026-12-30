import { type ReactNode } from "react";
import MessageMenu from "./MessageMenu";
import Dislikeicon from "@/icons/Dislikeicon";
import Likeicon from "@/icons/Likeicon";
import CopyIcon from "@/icons/CopyIcon";

interface MessageActionsProps {
  message?: string;
  onCopy?: () => void;
  onLike?: () => void;
  onDislike?: () => void;
  menuItems?: {
    label: string;
    onClick: () => void;
    icon?: ReactNode;
  }[];
}

function MessageActions({
  message = "",
  onCopy,
  onLike,
  onDislike,
  menuItems = [],
}: MessageActionsProps) {
  const buttonClass =
    "cursor-pointer rounded-lg px-2 py-1.5 text-xs text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0";

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        aria-label="Copy message"
        onClick={onCopy ?? (() => navigator.clipboard.writeText(message))}
        className={buttonClass}
      >
        <CopyIcon size="14px" />
      </button>

      <button
        type="button"
        aria-label="Like message"
        onClick={onLike}
        className={buttonClass}
      >
        <Likeicon size="14px" />
      </button>

      <button
        type="button"
        aria-label="Dislike message"
        onClick={onDislike}
        className={buttonClass}
      >
        <Dislikeicon size="14px" />
      </button>

      {menuItems.length > 0 && <MessageMenu items={menuItems} />}
    </div>
  );
}

export default MessageActions;
