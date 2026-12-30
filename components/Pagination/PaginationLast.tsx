import PaginationButton from "./PaginationButton";
import type { PaginationVariantProps } from "./paginationVariants";

type PaginationLastProps = PaginationVariantProps & {
  disabled?: boolean;
  onClick?: () => void;
};

function PaginationLast({ disabled, onClick, ...props }: PaginationLastProps) {
  return (
    <PaginationButton
      {...props}
      disabled={disabled}
      aria-label="Last page"
      onClick={onClick}
    >
      »
    </PaginationButton>
  );
}

export default PaginationLast;
