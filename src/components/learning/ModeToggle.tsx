import type { DeliveryMode } from "@/types/curriculum";

type ModeToggleProps = {
  value: DeliveryMode;
  onChange: (mode: DeliveryMode) => void;
};

export function ModeToggle({ value, onChange }: ModeToggleProps) {
  return (
    <div className="mode-toggle" role="tablist" aria-label="Learning mode switcher">
      <button
        className={value === "cohort" ? "active" : ""}
        type="button"
        onClick={() => onChange("cohort")}
      >
        Cohort
      </button>
      <button
        className={value === "self-paced" ? "active" : ""}
        type="button"
        onClick={() => onChange("self-paced")}
      >
        Self-paced
      </button>
    </div>
  );
}
