import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({ value, onChange, placeholder }: SearchBarProps) {
  return (
    <div className="relative">
      <Search
        size={20}
        aria-hidden="true"
        className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-muted)]"
      />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder ?? "Buscar"}
        className="w-full rounded-2xl border border-[var(--color-border)] pl-11 pr-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] bg-white shadow-sm"
      />
    </div>
  );
}
