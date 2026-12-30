import PaginationButton from "./PaginationButton";
import type { PaginationVariantProps } from "./paginationVariants";

type PaginationFirstProps = PaginationVariantProps & {
  disabled?: boolean;
  onClick?: () => void;
};

function PaginationFirst({
  disabled,
  onClick,
  ...props
}: PaginationFirstProps) {
  return (
    <PaginationButton
      {...props}
      disabled={disabled}
      aria-label="First page"
      onClick={onClick}
    >
      «
    </PaginationButton>
  );
}

export default PaginationFirst;
