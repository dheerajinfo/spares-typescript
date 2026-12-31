import { cn } from "@/utils/cn";

type GoalsCardProps = {
  className?: string;
  KPI: string;
  targetDate: string;
  description: string;
  current: number;
  target: number;
  status: string;
};

function GoalsCard({
  className,
  KPI = "KPI",
  targetDate = "Target Date",
  description = "Description",
  current = 0,
  target = 0,
  status = "In progress",
}: GoalsCardProps) {
  return (
    <div
      className={cn(
        "w-full lg:w-52 flex flex-col gap-16 rounded-md bg-white p-6 border border-neutral-100",
        className,
      )}
    >
      <div className="flex flex-col gap-2 items-start justify-start">
        <div className="flex flex-row items-center justify-between w-full">
          <h6 className="text-sm font-normal">{KPI}</h6>
          <p className="text-sm font-normal">{targetDate}</p>
        </div>
        <p className="text-sm font-normal">{description}</p>
      </div>
      <div className="flex flex-col gap-2 items-start justify-start">
        <div className="flex flex-row gap-3 items-center">
          <p className="text-xl font-bold">{current}</p>
          <p className="text-xl font-bold">/</p>
          <p className="text-xl font-bold">{target}</p>
        </div>
        <div className="flex items-center justify-center text-xs bg-neutral-000 text-neutral-800 font-normal rounded-sm px-3 h-6">
          {status}
        </div>
      </div>
    </div>
  );
}

export default GoalsCard;
