import { cn } from '@/utils/cn'

type TabContentProps = {
    children: React.ReactNode
    className?: string
}

function TabContent({ children, className }: TabContentProps) {
  return (
    <div className={cn("text-base w-full", className)}>
      {children}
    </div>
  )
}

export default TabContent