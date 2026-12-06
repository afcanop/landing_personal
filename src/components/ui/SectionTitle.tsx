export default function SectionTitle({
  eyebrow,
  children,
  className = "mb-10",
}: {
  eyebrow: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <p className="font-mono text-xs tracking-widest uppercase text-accent mb-2">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tighter text-text-primary">
        {children}
      </h2>
      <span
        aria-hidden="true"
        className="mt-4 block h-px w-16 bg-gradient-to-r from-accent to-transparent"
      />
    </div>
  )
}
