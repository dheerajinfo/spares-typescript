import { type ReactNode } from "react";
import { cn } from "@/utils/cn";
import MessageAttachment from "./MessageAttachment";
import MessageActions from "./MessageActions";

interface MessageProps {
  role?: "user" | "assistant";
  message?: string;
  content?: ReactNode;
  avatar?: ReactNode;
  citations?: {
    title: string;
    url: string;
    description?: string;
    favicon?: string;
  }[];
  attachments?: {
    type?: "image" | "document" | "video";
    media?: ReactNode;
    title?: string;
    text?: string;
    format?: string;
    size?: number;
    content?: ReactNode;
    action?: ReactNode;
    status?: "uploading" | "complete";
    uploaded?: number;
    total?: number;
    className?: string;
  }[];
  className?: string;
  onCopy?: () => void;
  onLike?: () => void;
  onDislike?: () => void;
  menuItems?: {
    label: string;
    onClick: () => void;
    icon?: ReactNode;
  }[];
}

function Message({
  role = "user",
  message,
  content,
  avatar,
  attachments = [],
  className,
  onCopy,
  onLike,
  onDislike,
  menuItems = [],
}: MessageProps) {
  const isUser = role === "user";

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-3",
        isUser ? "items-end" : "items-start",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-full items-start gap-3",
          isUser ? "flex-row-reverse" : "flex-row",
        )}
      >
        {avatar && (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-neutral-100">
            {avatar}
          </div>
        )}

        <div
          className={cn(
            "flex flex-col gap-3 rounded-md px-4 py-3",
            isUser
              ? "w-fit max-w-[85%] bg-neutral-100"
              : "min-w-0 flex-1 bg-neutral-50",
          )}
        >
          {attachments.length > 0 && (
            <div
              className={cn(
                "flex flex-wrap gap-2",
                isUser ? "justify-end" : "justify-start",
              )}
            >
              {attachments.map((attachment, index) => (
                <MessageAttachment key={index} {...attachment} />
              ))}
            </div>
          )}

          {message && (
            <p className="whitespace-pre-wrap text-sm leading-6 text-neutral-900">
              {message}
            </p>
          )}

          {content && <div className="w-full">{content}</div>}
        </div>
      </div>

      <MessageActions
        message={message}
        onCopy={onCopy}
        onLike={onLike}
        onDislike={onDislike}
        menuItems={menuItems}
      />
    </div>
  );
}

export default Message;
