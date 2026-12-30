import PaginationButton from "./PaginationButton";
import type { PaginationVariantProps } from "./paginationVariants";

type PaginationNextProps = PaginationVariantProps & {
  disabled?: boolean;
  onClick?: () => void;
};

function PaginationNext({ disabled, onClick, ...props }: PaginationNextProps) {
  return (
    <PaginationButton
      {...props}
      disabled={disabled}
      aria-label="Next page"
      onClick={onClick}
    >
      ›
    </PaginationButton>
  );
}

export default PaginationNext;
