export type PowerStatus = "ONLINE" | "OUTAGE";

const styles: Record<PowerStatus, string> = {
  ONLINE: "bg-success-container text-on-success-container",
  OUTAGE: "bg-error-container text-on-error-container",
};

const dotStyles: Record<PowerStatus, string> = {
  ONLINE: "bg-success",
  OUTAGE: "bg-error",
};

export default function StatusChip({
  status,
  pulse = false,
}: {
  status: PowerStatus;
  pulse?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 label-mono ${styles[status]}`}
    >
      <span className="relative flex h-1.5 w-1.5">
        {pulse && (
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${dotStyles[status]}`}
          />
        )}
        <span
          className={`relative inline-flex h-1.5 w-1.5 rounded-full ${dotStyles[status]}`}
        />
      </span>
      {status}
    </span>
  );
}
