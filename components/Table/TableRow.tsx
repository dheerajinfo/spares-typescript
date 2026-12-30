import { cn } from '@/utils/cn';

type TableRowProps = {
  children: React.ReactNode;
  className?: string;
};

function TableRow({children, className}: TableRowProps) {
  return (
    <tr className={cn('h-20', className)}>{children}</tr>
  )
}

export default TableRow