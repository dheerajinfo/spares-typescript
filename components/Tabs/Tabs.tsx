import { cn } from '@/utils/cn'

type TabsProps = {
    children: React.ReactNode
    className?: string
}

function Tabs({children, className }: TabsProps) {
  return (
    <div className={cn("w-full h-full", className)}>
      {children}
    </div>
  )
}

export default Tabs