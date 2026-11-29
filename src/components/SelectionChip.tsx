import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface SelectionChipProps {
  label: string;
  emoji?: string;
  selected: boolean;
  onToggle: () => void;
  /** Extra tone classes (e.g. a pastel bg) applied to the unselected chip. */
  tone?: string;
  /** When set, the selected chip shows this number instead of a tick. */
  order?: number;
  disabled?: boolean;
  title?: string;
  className?: string;
}

/**
 * The single selection chip used by Pantry Mode and the recipe generator.
 * Keeping one implementation is what keeps the two screens visually identical:
 * rounded-full pill, emoji + label, tick (or order number) when active.
 */
export const SelectionChip = ({
  label,
  emoji,
  selected,
  onToggle,
  tone,
  order,
  disabled = false,
  title,
  className,
}: SelectionChipProps) => (
  <button
    type="button"
    onClick={onToggle}
    aria-pressed={selected}
    disabled={disabled}
    title={title}
    className={cn(
      "flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs transition-all",
      tone ?? "bg-card",
      selected
        ? "border-primary font-medium text-foreground ring-1 ring-primary/40"
        : "border-border hover:border-primary/50",
      disabled && "cursor-not-allowed opacity-50",
      className
    )}
  >
    {emoji && <span aria-hidden="true">{emoji}</span>}
    <span>{label}</span>
    {selected &&
      (order ? (
        <span
          aria-hidden="true"
          className="flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground"
        >
          {order}
        </span>
      ) : (
        <Check className="w-3 h-3 text-primary" />
      ))}
  </button>
);