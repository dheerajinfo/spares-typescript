import { cn } from '@/utils/cn';

type RadioItemProps = {
    children: React.ReactNode; 
    className?: string;
}

function RadioItem({ children, className = '' }: RadioItemProps) {
  return (
    <div className={cn("flex flex-row items-center gap-3", className)}>
      {children}
    </div>
  );
}

export default RadioItem;