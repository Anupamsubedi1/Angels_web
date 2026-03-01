import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 md:px-7 md:py-4 font-bold text-[15px] transition-all duration-200";

  const styles =
    variant === "primary"
      ? "bg-navy text-white hover:bg-navy-dark shadow-[0_12px_28px_rgba(12,44,71,0.24)]"
      : "bg-white/70 text-navy border border-navy/25 hover:bg-white";

  if (href) {
    return (
      <Link href={href} className={`${base} ${styles} ${className}`}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={`${base} ${styles} ${className}`}>
      {children}
    </button>
  );
}
