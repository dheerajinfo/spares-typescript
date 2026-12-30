import { cn } from "@/utils/cn";

type DropdownMenuItemProps = {
    children: React.ReactNode;
    className?: string;
}

function DropdownMenuItem({ children, className, ...props }: DropdownMenuItemProps) {
  return (
    <button className={cn('h-8 flex flex-row items-center gap-2 px-2 rounded-sm bg-transparent hover:bg-neutral-000 active:bg-neutral-100 text-nowrap text-sm font-normal text-neutral-800', className)} {...props}>
        {children}
    </button>
  );
}

export default DropdownMenuItem;