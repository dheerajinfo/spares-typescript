import { cn } from '@/utils/cn';

interface TableDataProps {
    children: React.ReactNode;
    className?: string;
}

function TableData({children, className}: TableDataProps) {
  return (
    <td className={cn('text-sm font-normal px-3 text-start',className)}>{children}</td>
  )
}

export default TableData