import { type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Progress } from "@/components/Progress";

interface AttachmentProps {
  type?: "image" | "document" | "video";
  media?: ReactNode;
  title?: string;
  text?: string;
  format?: string;
  size?: number;
  content?: ReactNode;
  action?: ReactNode;
  onRemove?: () => void;
  status?: "uploading" | "complete";
  uploaded?: number;
  total?: number;
  className?: string;
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  if (bytes < 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

function Attachment({
  type = "document",
  media,
  title,
  text,
  format,
  size,
  content,
  action,
  onRemove,
  status = "complete",
  uploaded = 0,
  total = 0,
  className,
}: AttachmentProps) {
  const percentage =
    total > 0 ? Math.min(Math.round((uploaded / total) * 100), 100) : 0;

  const fileDetails =
    text ||
    [format, size !== undefined ? formatFileSize(size) : undefined]
      .filter(Boolean)
      .join(" · ");

  const uploadDetails =
    total > 0
      ? `${formatFileSize(uploaded)} / ${formatFileSize(total)}`
      : `${percentage}% uploaded`;

  const isUploading = status === "uploading";

  const actionNode =
    action ??
    (onRemove ? (
      <button
        type="button"
        onClick={onRemove}
        aria-label="Remove attachment"
        className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M4 4L10 10M4 10L10 4"
            strokeWidth="1"
            strokeLinecap="round"
            stroke="currentColor"
          />
        </svg>
      </button>
    ) : null);

  if (type === "image") {
    return (
      <div className={cn("w-40", className)}>
        <div className="relative aspect-square w-40 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
          {media && (
            <div className="h-full w-full [&>img]:h-full [&>img]:w-full [&>img]:object-cover">
              {media}
            </div>
          )}

          {isUploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <div className="rounded-xl bg-white p-3">
                <Progress
                  value={percentage}
                  max={100}
                  variant="circular"
                  label={`${percentage}%`}
                />
              </div>
            </div>
          )}

          {actionNode && <div className="absolute right-2 top-2">{actionNode}</div>}
        </div>

        <div className="mt-2 min-w-0">
          {title && (
            <p className="truncate text-sm font-medium text-neutral-900">
              {title}
            </p>
          )}

          {fileDetails && (
            <p className="mt-1 text-xs text-neutral-500">{fileDetails}</p>
          )}

          {content && <div className="mt-2">{content}</div>}

          {isUploading && (
            <div className="mt-3 flex flex-col items-start gap-2">
              <div className="flex items-center gap-3">
                <Progress
                  value={percentage}
                  max={100}
                  variant="circular"
                  label={`${percentage}%`}
                />

                <div>
                  <p className="text-xs font-medium text-neutral-900">
                    Uploading
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {uploadDetails}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border border-neutral-200 bg-white p-3",
        className,
      )}
    >
      {media && (
        <div className="flex shrink-0 items-center justify-center">{media}</div>
      )}

      <div className="min-w-0 flex-1">
        {title && (
          <p className="truncate text-sm font-medium text-neutral-900">
            {title}
          </p>
        )}

        {fileDetails && (
          <p className="mt-1 text-xs text-neutral-500">{fileDetails}</p>
        )}

        {content && <div className="mt-2">{content}</div>}

        {isUploading && (
          <div className="mt-3 flex flex-col items-start gap-2">
            <div className="flex items-center gap-3">
              <Progress
                value={percentage}
                max={100}
                variant="circular"
                label={`${percentage}%`}
              />

              <div className="min-w-0">
                <p className="text-xs font-medium text-neutral-900">
                  Uploading
                </p>
                <p className="mt-1 text-xs text-neutral-500">{uploadDetails}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {actionNode && <div className="shrink-0">{actionNode}</div>}
    </div>
  );
}

export default Attachment;
