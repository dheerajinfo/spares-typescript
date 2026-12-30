import { cn } from "@/utils/cn";
import ExternalLinkicon from "@/icons/ExternalLinkicon";

interface CitationsProps {
  citations: {
    title: string;
    url: string;
    description?: string;
    favicon?: string;
  }[];
  citationMessage?: string;
  className?: string;
}

function Citations({
  citations,
  citationMessage = "Sources",
  className,
}: CitationsProps) {
  if (!citations.length) return null;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <p className="text-xs font-medium text-neutral-500">{citationMessage}</p>

      <div className="flex flex-wrap items-center gap-2">
        {citations.map((citation, index) => (
          <a
            key={`${citation.url}-${index}`}
            href={citation.url}
            target="_blank"
            rel="noopener noreferrer"
            title={citation.description || citation.title}
            className="flex max-w-64 items-center gap-2 rounded-md border border-neutral-200 bg-white px-3 py-2 text-xs text-neutral-700 transition-colors hover:bg-neutral-50 focus:outline-none focus:ring-0"
          >
            {citation.favicon && (
              <img
                src={citation.favicon}
                alt=""
                className="h-4 w-4 shrink-0 rounded-sm object-contain"
              />
            )}

            <span className="truncate">{citation.title}</span>
            <ExternalLinkicon size="14px" />
          </a>
        ))}
      </div>
    </div>
  );
}

export default Citations;
