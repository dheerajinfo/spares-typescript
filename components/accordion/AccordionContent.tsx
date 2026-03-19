import React from 'react'
import { cn } from '@/utils/cn'

interface AccordionContentProps {
  children: React.ReactNode;
  className?: string;
}

function AccordionContent({children, className}: AccordionContentProps) {
  return (
    <p className={cn("text-base font-normal", className)}>{children}</p>
  )
}

export default AccordionContent
