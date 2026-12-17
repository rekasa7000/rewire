import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// shadcn/ui button (base-nova), restyled to the house rules (docs/DESIGN.md#4-components):
// - primary: #ff6a1f fill, deep-teal text, both themes. It is the one orange thing in a view.
//   Hover adds an inset teal line; the fill never darkens (teal on a darker orange fails 4.5:1).
// - secondary and destructive: ink outline. Destructive is never red; its label must say what it does.
// - focus: the global 2 px ink ring (src/styles/global.css), never orange.
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-[background-color,box-shadow] duration-150 ease-out select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary: "bg-accent-fill text-on-accent hover:inset-ring-2 hover:inset-ring-on-accent",
        secondary: "border-[1.5px] border-line-strong bg-transparent text-ink hover:bg-surface",
        ghost: "bg-transparent text-ink hover:bg-surface",
        destructive: "border-[1.5px] border-line-strong bg-transparent text-ink hover:bg-surface",
        link: "h-auto bg-transparent px-0 text-ink underline underline-offset-4 hover:decoration-2",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-base",
        lg: "h-12 px-6 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

// eslint-disable-next-line react-refresh/only-export-components -- shadcn pattern: variants are shared
export { Button, buttonVariants };
