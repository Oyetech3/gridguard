import { HTMLAttributes } from "react";

export default function Card({
  className = "",
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-xl border border-outline-variant/40 bg-surface-container-lowest p-4 shadow-[0_4px_6px_-1px_rgb(0_0_0_/_0.05)] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
