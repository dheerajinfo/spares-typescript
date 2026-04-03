import { Stack } from '@/layouts/Stack';
import { Inline } from '@/layouts/Inline';
import { cn } from '@/utils/cn';

export type DataCardProps = {
  title: string;
  value: string | number;
  change?: string | number;
  className?: string;
};

function DataCard({ title, value, change, className }: DataCardProps) {
  return (
    <Stack
      className={cn(
        'gap-6 bg-white text-black p-6 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 rounded-base shadow-sm hover:shadow-md transition-shadow',
        className
      )}
    >
      <Inline className="justify-between">
        <h6 className="text-tiny font-normal">{title}</h6>
      </Inline>

      <h3 className="text-4xl font-bold">{value}</h3>

      {change !== undefined && (
        <div className="bg-neutral-100 h-6 px-3 flex items-center justify-center w-fit rounded-sm">
          <p className="text-sm font-normal">{change}</p>
        </div>
      )}
    </Stack>
  );
}

export default DataCard;