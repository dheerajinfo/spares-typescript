import { useState } from "react";
import { cn } from "@/utils/cn";

import PaginationButton from "./PaginationButton";
import PaginationContent from "./PaginationContent";
import PaginationEllipsis from "./PaginationEllipsis";
import PaginationPrevious from "./PaginationPrevious";
import PaginationNext from "./PaginationNext";
import PaginationFirst from "./PaginationFirst";
import PaginationLast from "./PaginationLast";

import type { PaginationVariantProps } from "./paginationVariants";

export type PaginationProps = PaginationVariantProps & {
  totalPages: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  siblingCount?: number;
  showPreviousNext?: boolean;
  showFirstLast?: boolean;
  className?: string;
};

type PageItem = number | "...";

function Pagination({
  totalPages,
  page,
  defaultPage = 1,
  onPageChange,
  siblingCount = 1,
  variant = "default",
  size = "md",
  shape = "default",
  showPreviousNext = true,
  showFirstLast = false,
  className,
}: PaginationProps) {
  const [internalPage, setInternalPage] = useState(defaultPage);

  const currentPage = page ?? internalPage;

  const goToPage = (nextPage: number) => {
    const safePage = Math.max(1, Math.min(totalPages, nextPage));

    if (safePage === currentPage) return;

    if (page === undefined) {
      setInternalPage(safePage);
    }

    onPageChange?.(safePage);
  };

  const getPages = (): PageItem[] => {
    const totalNumbers = siblingCount * 2 + 5;

    if (totalPages <= totalNumbers) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const leftSibling = Math.max(currentPage - siblingCount, 1);
    const rightSibling = Math.min(currentPage + siblingCount, totalPages);

    const showLeftDots = leftSibling > 2;
    const showRightDots = rightSibling < totalPages - 1;

    if (!showLeftDots && showRightDots) {
      return [
        ...Array.from({ length: siblingCount * 2 + 3 }, (_, i) => i + 1),
        "...",
        totalPages,
      ];
    }

    if (showLeftDots && !showRightDots) {
      return [
        1,
        "...",
        ...Array.from(
          { length: siblingCount * 2 + 3 },
          (_, i) => totalPages - (siblingCount * 2 + 2) + i,
        ),
      ];
    }

    return [
      1,
      "...",
      ...Array.from(
        { length: siblingCount * 2 + 1 },
        (_, i) => leftSibling + i,
      ),
      "...",
      totalPages,
    ];
  };

  if (totalPages <= 0) return null;

  const buttonProps = { variant, size, shape };

  return (
    <nav aria-label="Pagination" className={cn("flex items-center", className)}>
      <PaginationContent>
        {showFirstLast && (
          <PaginationFirst
            {...buttonProps}
            disabled={currentPage === 1}
            onClick={() => goToPage(1)}
          />
        )}

        {showPreviousNext && (
          <PaginationPrevious
            {...buttonProps}
            disabled={currentPage === 1}
            onClick={() => goToPage(currentPage - 1)}
          />
        )}

        {getPages().map((item, index) => {
          if (item === "...") {
            return <PaginationEllipsis key={`ellipsis-${index}`} />;
          }

          return (
            <PaginationButton
              key={item}
              {...buttonProps}
              active={currentPage === item}
              aria-label={`Page ${item}`}
              aria-current={currentPage === item ? "page" : undefined}
              onClick={() => goToPage(item)}
            >
              {item}
            </PaginationButton>
          );
        })}

        {showPreviousNext && (
          <PaginationNext
            {...buttonProps}
            disabled={currentPage === totalPages}
            onClick={() => goToPage(currentPage + 1)}
          />
        )}

        {showFirstLast && (
          <PaginationLast
            {...buttonProps}
            disabled={currentPage === totalPages}
            onClick={() => goToPage(totalPages)}
          />
        )}
      </PaginationContent>
    </nav>
  );
}

export default Pagination;
