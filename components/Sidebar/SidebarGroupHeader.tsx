import { cn } from "@/utils/cn";

type SidebarGroupHeaderProps = {
  children: React.ReactNode;
  className?: string;
};

function SidebarGroupHeader({children, className}: SidebarGroupHeaderProps) {
  return (
    <h6 className={cn('text-sm font-normal text-neutral-500', className)}>
         {children || "Menu"}
    </h6>
  );
}

export default SidebarGroupHeader;