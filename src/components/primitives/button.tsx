import { AnchorHTMLAttributes, ButtonHTMLAttributes, forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * DESIGN.md Buttons (light surface):
 *   Primary:   Ink bg, white text. Hover → Graphite. NO scale, NO shadow.
 *   Secondary: transparent bg, 1px Ink border, Ink text. Hover → Ink bg, white text.
 *
 * On dark surface (variant `surface="dark"`):
 *   Primary:   white bg, ink text. Hover → fog bg.
 *   Secondary: transparent bg, 1px white border, white text. Hover → white bg, ink text.
 *
 * NEVER gold, never sapphire-blue, never gradient. Monochrome weight only.
 * 6px radius, 14/28 padding desktop, 16/32 padding mobile (larger touch target).
 */
const buttonStyles = cva(
  // base
  "inline-flex items-center justify-center gap-2 rounded-md font-sans font-semibold tracking-tight " +
    "transition-colors duration-200 ease-out focus:outline-none focus-visible:ring-2 " +
    "focus-visible:ring-offset-2 focus-visible:ring-ink focus-visible:ring-offset-white " +
    "disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap",
  {
    variants: {
      variant: {
        primary: "",
        secondary: "",
      },
      surface: {
        light: "",
        dark: "focus-visible:ring-offset-ink focus-visible:ring-white",
      },
      size: {
        md: "text-[15px] px-6 py-3 md:py-3 min-h-[44px]",
        lg: "text-[16px] px-8 py-4 min-h-[52px]",
      },
    },
    compoundVariants: [
      {
        variant: "primary",
        surface: "light",
        class: "bg-ink text-white hover:bg-graphite",
      },
      {
        variant: "secondary",
        surface: "light",
        class:
          "bg-transparent text-ink ring-1 ring-inset ring-ink hover:bg-ink hover:text-white",
      },
      {
        variant: "primary",
        surface: "dark",
        class: "bg-white text-ink hover:bg-fog",
      },
      {
        variant: "secondary",
        surface: "dark",
        class:
          "bg-transparent text-white ring-1 ring-inset ring-white/40 hover:bg-white hover:text-ink",
      },
    ],
    defaultVariants: {
      variant: "primary",
      surface: "light",
      size: "md",
    },
  }
);

type ButtonVariants = VariantProps<typeof buttonStyles>;

type CommonProps = ButtonVariants & {
  className?: string;
};

export type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;
export type ButtonLinkProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, surface, size, ...rest }, ref) => (
    <button
      ref={ref}
      className={cn(buttonStyles({ variant, surface, size }), className)}
      {...rest}
    />
  )
);
Button.displayName = "Button";

export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ className, variant, surface, size, ...rest }, ref) => (
    <a
      ref={ref}
      className={cn(buttonStyles({ variant, surface, size }), className)}
      {...rest}
    />
  )
);
ButtonLink.displayName = "ButtonLink";
