import { cn } from '@/utils/cn';

interface TableProps {
    className?: string;
    children: React.ReactNode;
}

function Table({className, children}: TableProps) {
  return (
    <table className={cn('w-full', className)}>
        {children}
    </table>    
  )
}

export default Table