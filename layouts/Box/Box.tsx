import { type ReactNode } from 'react';
import { cn } from '@/utils/cn';

type BoxProps = {
  children: ReactNode;
  className?: string;
};

function Box({ className, children }: BoxProps) {
  return (
    <div className={cn("flex items-center justify-center w-full", className)}>
        {children}
    </div>
  );
}

export default Box;