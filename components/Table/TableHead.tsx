import { cn } from '@/utils/cn';

interface TableHeadProps {
  children: React.ReactNode;
  className?: string;
}

function TableHead({ children, className }: TableHeadProps) {
  return (
    <th className={cn('bg-neutral-000 text-neutral-900 text-base font-medium h-10 px-3 text-start',className)}>{children}</th>
  );
}

export default TableHead;