import MotionToggle from "@/components/ui/MotionToggle"

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-accent/10 py-8 text-center text-text-tertiary text-sm">
      <div className="max-w-7xl mx-auto px-8 flex flex-col items-center">
        <p>&copy; {year} Andrés Felipe Cano Piedrahita.</p>
        <MotionToggle />
      </div>
    </footer>
  )
}
