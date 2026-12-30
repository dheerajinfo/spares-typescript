import { cn } from "@/utils/cn";

type DrawerContentProps = {
    children: React.ReactNode;
    className?: string;
}   

function DrawerContent({ children, className }: DrawerContentProps) {
  return (
    <div className={cn('px-4 py-8', className)}>
        {children}
    </div>
  );
}

export default DrawerContent;