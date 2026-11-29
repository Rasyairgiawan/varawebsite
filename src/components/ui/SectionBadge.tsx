import React from "react";

interface SectionBadgeProps {
  children: React.ReactNode;
  variant?: "light" | "dark";
  className?: string;
}

export default function SectionBadge({
  children,
  variant = "light",
  className = "",
}: SectionBadgeProps) {
  const styles =
    variant === "dark"
      ? "bg-blue-500/15 text-blue-300 border-blue-400/30"
      : "bg-blue-50/90 text-blue-600 border-blue-200/80";

  return (
    <span
      className={`inline-flex items-center justify-center px-3.5 py-1 rounded-full text-[13px] font-bold uppercase tracking-[0.08em] border shadow-2xs mb-4 select-none ${styles} ${className}`}
    >
      [ {children} ]
    </span>
  );
}
