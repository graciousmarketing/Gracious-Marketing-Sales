import { cn } from "@/lib/utils"

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  invert = false,
}: {
  eyebrow: string
  title: string
  description?: string
  className?: string
  invert?: boolean
}) {
  return (
    <div className={cn("text-center", className)}>
      <p className="text-xs font-bold uppercase tracking-widest text-org-text">
        {eyebrow}
      </p>

      <h2
        className={cn(
          "mt-2 text-balance text-3xl font-bold tracking-tight sm:text-4xl",
          invert ? "text-navy-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg",
            invert && "text-navy-foreground/80",
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}