import PaginationButton from "./PaginationButton";
import type { PaginationVariantProps } from "./paginationVariants";

type PaginationPreviousProps = PaginationVariantProps & {
  disabled?: boolean;
  onClick?: () => void;
};

function PaginationPrevious({
  disabled,
  onClick,
  ...props
}: PaginationPreviousProps) {
  return (
    <PaginationButton
      {...props}
      disabled={disabled}
      aria-label="Previous page"
      onClick={onClick}
    >
      ‹
    </PaginationButton>
  );
}

export default PaginationPrevious;
