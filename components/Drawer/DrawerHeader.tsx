import { cn } from "@/utils/cn";

type DrawerHeaderProps = {
    children: React.ReactNode;
    className?: string;
}                   

function DrawerHeader({ children, className }: DrawerHeaderProps) {
  return (
    <div className={cn('px-4 py-8', className)}>
        {children}
    </div>
  );
}

export default DrawerHeader;