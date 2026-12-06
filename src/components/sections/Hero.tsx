import { stats } from "@/data/stats"
import CountUp from "@/components/ui/CountUp"
import Reveal from "@/components/ui/Reveal"
import TiltCard from "@/components/ui/TiltCard"
import Terminal from "@/components/ui/Terminal"

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-6 sm:px-8 max-w-7xl mx-auto"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float-slow absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-accent-secondary/[0.07] blur-[130px]" />
      </div>

      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        <div className="space-y-6">
          <Reveal direction="up" delay={0}>
            <div className="inline-flex items-center gap-3 border border-accent/20 rounded-full px-4 py-1.5 text-accent text-sm font-semibold">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Disponible para nuevos retos
            </div>
          </Reveal>

          <Reveal direction="up" delay={90}>
            <h1 className="text-4xl sm:text-6xl font-display font-extrabold leading-[1.05] tracking-tighter text-text-primary">
              Andrés Felipe <span className="text-accent">Cano Piedrahita</span>
            </h1>
          </Reveal>

          <Reveal direction="up" delay={180}>
            <p className="text-lg sm:text-xl text-text-secondary max-w-[500px]">
              Construyo{" "}
              <span className="font-semibold text-text-primary">aplicaciones web escalables</span>,
              APIs y automatizaciones que llegan a producción.
              <span className="mt-2 block text-base text-text-tertiary">
                Desarrollador Full Stack · Soluciones web de extremo a extremo
              </span>
            </p>
          </Reveal>

          <Reveal direction="up" delay={270}>
            <div className="flex gap-3 flex-wrap">
              <a
                href="#contact"
                className="group px-7 py-3 rounded-lg font-bold text-sm bg-accent text-bg-darker no-underline transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/25"
              >
                Contáctame
                <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-0.5">
                  →
                </span>
              </a>
              <a
                href="#projects"
                className="group px-7 py-3 rounded-lg font-bold text-sm border border-accent/30 text-accent no-underline transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent/10"
              >
                Ver proyectos
                <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal direction="up" delay={360}>
            <dl className="flex flex-wrap gap-8 pt-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="text-2xl font-bold text-text-primary">
                    <CountUp value={stat.number} />
                  </dd>
                  <dt className="text-sm text-text-tertiary">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal direction="right" delay={220} className="hidden lg:block">
          <TiltCard maxTilt={3} className="rounded-xl">
            <Terminal />
          </TiltCard>
        </Reveal>
      </div>
    </section>
  )
}
