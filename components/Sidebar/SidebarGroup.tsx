import { cn } from "@/utils/cn";

type SidebarGroupProps = {
  children: React.ReactNode;
  className?: string;
};

function SidebarGroup({children, className}: SidebarGroupProps) {
  return (
    <div className={cn('flex flex-col gap-4 py-8 px-4', className)}>
      {children}
    </div>
  );
}

export default SidebarGroup;