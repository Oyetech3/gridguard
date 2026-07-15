import type { PowerState } from "@/lib/types";

const blockColor: Record<PowerState, string> = {
  ONLINE: "bg-success",
  OUTAGE: "bg-error",
};

export default function StatusTimeline({
  statuses,
  className = "",
}: {
  statuses: PowerState[];
  className?: string;
}) {
  if (statuses.length === 0) {
    return <div className={`h-6 ${className}`} />;
  }

  return (
    <div className={`flex h-6 items-stretch gap-0.5 ${className}`}>
      {statuses.map((status, i) => (
        <span
          key={i}
          title={status}
          className={`flex-1 rounded-[2px] ${blockColor[status]} ${
            i === statuses.length - 1 ? "opacity-100" : "opacity-70"
          }`}
        />
      ))}
    </div>
  );
}
