import { cn } from "@/utils/cn";

type SeparatorProps = {
    className?: string;
};

function Separator({className} : SeparatorProps) {
  return (
    <div className={cn('h-0.5 border-b border-neutral-100', className)}></div>
  );
}

export default Separator;