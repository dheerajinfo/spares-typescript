import React from 'react'
import { cn } from '@/utils/cn'

interface AccordionItemProps {
  children: React.ReactNode;
  className?: string;
}

function AccordionItem({children, className}: AccordionItemProps) {
  return (
    <div className={cn(className)}>
      {children}
    </div>
  )
}

export default AccordionItem
