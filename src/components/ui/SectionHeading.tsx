import { Petal } from "@/components/ui/Petal";
import { toneClasses } from "@/lib/tone";
import type { Tone } from "@/lib/types";

export function SectionTitle({
  children,
  tone = "flame",
  gap = "mr-3.5",
  compact = false,
}: {
  children: React.ReactNode;
  tone?: Tone;
  gap?: string;
  compact?: boolean;
}) {
  return (
    <h2 className={`font-serif font-bold ${compact ? "text-xl" : "text-2xl"}`}>
      <Petal className={`size-3 align-middle ${compact ? "mr-2.5" : gap} ${toneClasses[tone].bg}`} />
      {children}
    </h2>
  );
}

/** Charcoal 3px top rule, petal + serif title, optional action on the right. */
export function SectionHeading({
  title,
  tone = "flame",
  action,
  alignBaseline = false,
  compact = false,
}: {
  title: string;
  tone?: Tone;
  action?: React.ReactNode;
  alignBaseline?: boolean;
  /** Smaller title for narrow sidebar columns. */
  compact?: boolean;
}) {
  return (
    <div
      className={`mb-5 flex justify-between gap-4 border-t-[3px] border-ink pt-3 ${
        alignBaseline ? "items-baseline" : "items-center"
      }`}
    >
      <SectionTitle tone={tone} compact={compact}>{title}</SectionTitle>
      {action}
    </div>
  );
}
