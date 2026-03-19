import React from 'react'
import { cn } from '@/utils/cn'

interface AccordionProps {
  children: React.ReactNode;    
  className?: string;
}

function Accordion({children, className}: AccordionProps) {
  return (
    <div className={cn(className)}>
      {children}
    </div>
  )
}

export default Accordion