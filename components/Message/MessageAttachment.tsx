import { type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Progress } from "../Progress";

interface MessageAttachmentProps {
  type?: "image" | "document" | "video";
  media?: ReactNode;
  title?: string;
  text?: string;
  format?: string;
  size?: number;
  content?: ReactNode;
  action?: ReactNode;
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

function MessageAttachment({
  type = "document",
  media,
  title,
  text,
  format,
  size,
  content,
  action,
  status = "complete",
  uploaded = 0,
  total = 0,
  className,
}: MessageAttachmentProps) {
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

          {action && <div className="absolute right-2 top-2">{action}</div>}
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

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export default MessageAttachment;
