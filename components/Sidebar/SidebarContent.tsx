import { cn } from "@/utils/cn";

type SidebarContentProps = {
  children: React.ReactNode;
  className?: string;
};

function SidebarContent({children, className}: SidebarContentProps) {
  return (
    <div className={cn('flex flex-col gap-8 py-8', className)}>
      {children}
    </div>
  );
}

export default SidebarContent;