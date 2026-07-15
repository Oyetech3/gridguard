import { Search, Bell, UserCircle2 } from "lucide-react";

export default function Topbar({
  placeholder = "Search system assets...",
  rightSlot,
}: {
  placeholder?: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <header className="flex items-center gap-4 border-b border-outline-variant/40 bg-surface px-8 py-4">
      <div className="relative flex-1 max-w-md">
        <Search
          size={18}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
        />
        <input
          type="text"
          placeholder={placeholder}
          className="h-10 w-full rounded-md border border-outline-variant/50 bg-surface-container-lowest pl-10 pr-3 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary-container focus:outline-none focus:ring-2 focus:ring-primary-container/30"
        />
      </div>

      {rightSlot}

      <div className="ml-auto flex items-center gap-4">
        <button
          aria-label="Notifications"
          className="relative rounded-full p-2 text-on-surface-variant hover:bg-surface-container-low"
        >
          <Bell size={20} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-error" />
        </button>
        <UserCircle2 size={28} className="text-on-surface-variant" />
      </div>
    </header>
  );
}
