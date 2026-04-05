interface SectionHeaderProps {
  tag?: string
  headline: string
  description?: string
  alignment?: "left" | "center"
  dark?: boolean
}

export function SectionHeader({
  tag,
  headline,
  description,
  alignment = "center",
  dark = false,
}: SectionHeaderProps) {
  const alignClass = alignment === "center" ? "text-center" : "text-left"
  const headlineColor = dark ? "text-white" : "text-[#1A1A1A]"
  const descColor = dark ? "text-white/70" : "text-[#6B6B6B]"

  return (
    <div className={`${alignClass} mb-12`}>
      {tag && (
        <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-[#C8A85C]">
          {tag}
        </span>
      )}
      <h2
        className={`font-[family-name:var(--font-heading)] text-3xl font-bold md:text-4xl lg:text-5xl ${headlineColor}`}
      >
        {headline}
      </h2>
      {description && (
        <p className={`mx-auto mt-4 max-w-2xl text-lg leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  )
}
