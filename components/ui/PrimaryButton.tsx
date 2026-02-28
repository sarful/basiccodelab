import type { ReactNode } from "react";
import Link from "next/link";
import clsx from "clsx";

type CommonProps = {
  children: ReactNode;
  className?: string;
};

type LinkProps = CommonProps & {
  href: string;
  ariaLabel?: string;
  prefetch?: boolean;
};

type ButtonProps = CommonProps & {
  onClick: () => void;
  type?: "button" | "submit";
};

const baseClassName =
  "focus-ring inline-flex items-center justify-center rounded-xl border border-primary bg-primary px-4 py-2.5 text-sm font-semibold text-bg transition hover:opacity-90";

export function PrimaryLinkButton({
  href,
  children,
  className,
  ariaLabel,
  prefetch
}: LinkProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      prefetch={prefetch}
      className={clsx(baseClassName, className)}
    >
      {children}
    </Link>
  );
}

export function PrimaryButton({
  onClick,
  type = "button",
  children,
  className
}: ButtonProps) {
  return (
    <button type={type} onClick={onClick} className={clsx(baseClassName, className)}>
      {children}
    </button>
  );
}
