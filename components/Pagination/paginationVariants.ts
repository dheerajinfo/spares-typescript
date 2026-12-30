import { cva, type VariantProps } from "class-variance-authority";

export const paginationVariants = cva(
  "inline-flex items-center justify-center font-normal transition-colors duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        default:
          "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 data-[active=true]:bg-neutral-900 data-[active=true]:text-white",
        outline:
          "border border-neutral-200 bg-transparent text-neutral-700 hover:bg-neutral-100 data-[active=true]:border-neutral-900 data-[active=true]:bg-neutral-900 data-[active=true]:text-white",
        ghost:
          "bg-transparent text-neutral-600 hover:bg-neutral-100 data-[active=true]:bg-neutral-100 data-[active=true]:text-neutral-950",
        capsule:
          "rounded-full bg-transparent text-neutral-600 hover:bg-neutral-100 data-[active=true]:bg-neutral-900 data-[active=true]:text-white",
      },
      size: {
        sm: "h-8 min-w-8 px-2 text-xs",
        md: "h-9 min-w-9 px-3 text-sm",
        lg: "h-11 min-w-11 px-3.5 text-base",
      },
      shape: {
        default: "rounded-md",
        capsule: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      shape: "default",
    },
  }
);

export type PaginationVariantProps = VariantProps<
  typeof paginationVariants
>;
