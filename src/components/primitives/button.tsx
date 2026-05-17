import {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";

/**
 * E3 button-in-button. DESIGN.md "Button-in-button":
 *   pill, padding 9px 9px 9px 26px, weight 600, 15px, gap 16px
 *   trailing .ic is a 38px circle holding a ~15px icon
 *
 * Variants:
 *   gold  — Gold fill, Ink text. Primary CTA. Hover → Gold-bright, icon nudges.
 *   ghost — faint white fill, white text, faint border. For dark surfaces.
 *   dark  — Ink fill, white text. For light surfaces.
 *
 * The trailing-icon circle nudging up-right on hover is the signature
 * interaction. Pass the glyph via `icon`.
 */
type ButtonVariant = "gold" | "ghost" | "dark";

const variantClass: Record<ButtonVariant, string> = {
  gold: "bg-gold text-ink border-transparent hover:bg-gold-bright",
  ghost:
    "bg-white/[0.03] text-white border-white/[0.16] hover:border-white/40 hover:bg-white/[0.06]",
  dark: "bg-ink text-white border-transparent hover:bg-graphite-2",
};

const icClass: Record<ButtonVariant, string> = {
  gold: "bg-ink/[0.16]",
  ghost: "bg-white/[0.08]",
  dark: "bg-white/[0.12]",
};

const base =
  "group inline-flex items-center gap-4 rounded-full border py-2.5 pl-[26px] pr-2.5 " +
  "font-sans text-[15px] font-semibold leading-none no-underline " +
  "transition-[transform,background-color,border-color] duration-[400ms] ease-house " +
  "active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-ink whitespace-nowrap";

function Inner({
  variant,
  icon,
  children,
}: {
  variant: ButtonVariant;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <span>{children}</span>
      {icon ? (
        <span
          aria-hidden
          className={cn(
            "grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full",
            "transition-transform duration-[400ms] ease-house",
            "group-hover:translate-x-[3px] group-hover:-translate-y-[2px]",
            icClass[variant]
          )}
        >
          {icon}
        </span>
      ) : null}
    </>
  );
}

type CommonProps = {
  variant?: ButtonVariant;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

export type ButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">;
export type ButtonLinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children">;

export function Button({
  variant = "gold",
  icon,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={cn(base, variantClass[variant], className)}
      {...rest}
    >
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}

export function ButtonLink({
  variant = "gold",
  icon,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a className={cn(base, variantClass[variant], className)} {...rest}>
      <Inner variant={variant} icon={icon}>
        {children}
      </Inner>
    </a>
  );
}
