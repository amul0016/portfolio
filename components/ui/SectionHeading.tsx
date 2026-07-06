import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("mb-14 max-w-2xl", align === "center" && "mx-auto text-center")}>
      <div className={cn("mb-4 flex items-center gap-3", align === "center" && "justify-center")}>
        <span className="node-dot" aria-hidden="true" />
        <p className="eyebrow">{eyebrow}</p>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink-100">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-ink-500 leading-relaxed">{description}</p>
      )}
    </div>
  );
}
