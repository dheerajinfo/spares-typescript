import { cn } from "@/utils/cn";

type SidebarProps = {
  children: React.ReactNode;
  className?: string;
};  

function Sidebar({children, className}: SidebarProps) {
  return (
    <div className={cn('flex flex-col gap-0 w-fit h-full', className)} >
      {children}
    </div>
  );
}

export default Sidebar;