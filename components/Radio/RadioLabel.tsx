import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface RadioLabelProps {
  htmlFor?: string;
  children?: ReactNode;
  className?: string;
}

function RadioLabel({ htmlFor, children, className = '' }: RadioLabelProps) {
  return (
    <label htmlFor={htmlFor} className={cn('cursor-pointer text-base font-normal', className)}>
      {children}
    </label>
  );
}

export default RadioLabel;