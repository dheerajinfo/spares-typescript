import type { ReactNode } from "react";
import Placeholdericon from "@/icons/Placeholdericon";

type AlertProps = {
  title: string;
  description: string;
  deleteLabel?: string;
  loading?: boolean;
  icon?: ReactNode;
  onDelete: () => void;
  onCancel: () => void;
  onClick?: () => void;
};

function Alert({
  title,
  description,
  deleteLabel = "Delete",
  loading = false,
  icon,
  onDelete,
  onCancel,
  onClick,
}: AlertProps) {
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center">
      <div
        onClick={onClick}
        className="fixed inset-0 z-40 bg-neutral-000/70 backdrop-blur-none"
      />

      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="relative z-50 m-0 flex h-fit w-[90%] min-w-0 max-w-md flex-col items-center justify-center gap-6 rounded-md bg-white px-0 py-0 text-sm text-black shadow-lg lg:w-1/2 lg:max-w-none">
          <div className="flex flex-col items-center justify-center gap-4 px-6 pt-6">
            {icon ?? <Placeholdericon />}

            <div className="flex flex-col items-center justify-center gap-2">
              <h1 className="text-lg">{title}</h1>
              <p className="text-tiny text-center font-normal">{description}</p>
            </div>
          </div>

          <div className="my-0 h-0.5 w-full border-b border-neutral-100 py-0" />

          <div className="flex w-full flex-row items-center justify-between px-6 pb-6">
            <button
              type="button"
              className="flex h-9 w-fit cursor-pointer items-center justify-center rounded-sm bg-neutral-000 px-5 text-sm font-normal text-neutral-700 hover:bg-neutral-000 hover:font-medium hover:text-neutral-800 active:bg-neutral-000 active:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={onDelete}
              disabled={loading}
            >
              {loading ? "Deleting" : deleteLabel}
            </button>

            <button
              type="button"
              className="flex h-9 w-fit cursor-pointer items-center justify-center rounded-sm bg-neutral-000 px-5 text-sm font-normal text-neutral-700 hover:bg-neutral-000 hover:font-medium hover:text-neutral-800 active:bg-neutral-000 active:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={onCancel}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Alert;
