import { cn } from '@/utils/cn'

type TabsNavProps = {
    children: React.ReactNode
    className?: string
}                                       

function TabsNav({ children, className }: TabsNavProps) {
  return (
    <div className={cn("flex flex-row", className)}>
      {children}
    </div>
  )
}

export default TabsNav