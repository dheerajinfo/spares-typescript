import { cn } from "@/utils/cn";

type DrawerFooterProps = {
    children: React.ReactNode;
    className?: string;
}

function DrawerFooter({ children, className }: DrawerFooterProps) {
  return (
    <div className={cn('px-4 py-8', className)}>
        {children}
    </div>
  );
}

export default DrawerFooter;