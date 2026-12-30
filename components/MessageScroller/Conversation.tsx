import { cn } from "@/utils/cn";
import { type ReactNode } from "react";

type ConversationProps = {
  className?: string;
  children?: ReactNode;
};

function Conversation({ className, children }: ConversationProps) {
  return <div className={cn("flex flex-col gap-6", className)}>{children}</div>;
}

export default Conversation;
