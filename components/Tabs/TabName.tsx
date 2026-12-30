import { cn } from '@/utils/cn'

type TabNameProps = {
    children: React.ReactNode
    onClick: () => void
    className?: string
}

function TabName({ children, onClick, className }: TabNameProps) {
  return (
    <button onClick={onClick} className={cn('flex items-center justify-center cursor-pointer text-sm font-normal px-5 rounded', className)}>
      {children}
    </button>
  )
}

export default TabName