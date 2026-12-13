"use client"

import type { Project } from "@/types"
import { projects } from "@/data/projects"
import CountUp from "@/components/ui/CountUp"
import Reveal from "@/components/ui/Reveal"
import SectionTitle from "@/components/ui/SectionTitle"
import TiltCard from "@/components/ui/TiltCard"
import WorkPreview from "@/components/ui/WorkPreview"

function FeaturedCase({ project, index }: { project: Project; index: number }) {
  const isProgress = project.statusTone === "progress"
  const reversed = index % 2 === 1

  const badgeClass = isProgress
    ? "border-amber-400/25 bg-amber-400/10 text-amber-500"
    : "border-emerald-400/20 bg-emerald-400/10 text-emerald-500"
  const dotClass = isProgress ? "bg-amber-500" : "bg-emerald-500"
  const glow = isProgress
    ? "radial-gradient(circle at 25% 20%, rgba(245, 158, 11, 0.16), transparent 55%)"
    : "radial-gradient(circle at 25% 20%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 55%)"

  return (
    <TiltCard
      maxTilt={3}
      className="group relative overflow-hidden rounded-2xl border border-accent/15 bg-surface/50 transition-colors duration-300 hover:border-accent/35"
    >
      <div
        className={`grid ${
          reversed ? "md:grid-cols-[1fr_1.15fr]" : "md:grid-cols-[1.15fr_1fr]"
        }`}
      >
        <div className={`flex flex-col p-7 sm:p-10 ${reversed ? "md:order-2" : ""}`}>
          <div className="mb-8 flex flex-wrap items-center gap-3">
            {project.status && (
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] ${badgeClass}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${dotClass} animate-pulse`} />
                {project.status}
              </span>
            )}
            <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.2em] text-text-tertiary sm:inline">
              Caso destacado · {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <p className="mb-2 font-mono text-xs uppercase tracking-[0.22em] text-accent">
            {project.category}
          </p>
          <h3 className="mb-3 text-4xl font-display font-extrabold tracking-tighter text-text-primary sm:text-5xl">
            {project.title}
          </h3>
          <p className="mb-5 max-w-md text-base text-text-secondary">{project.description}</p>

          {project.summary && project.summary.length > 0 && (
            <ul className="mb-6 max-w-md list-none space-y-1.5">
              {project.summary.map((item) => (
                <li
                  key={item}
                  className="relative pl-4 text-sm text-text-secondary before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-accent"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}

          <div className="mb-8 inline-flex w-fit items-center gap-3 rounded-lg border border-accent/10 bg-bg-darker/40 px-4 py-3">
            <span className={`h-2 w-2 rounded-full ${dotClass} animate-pulse`} />
            <span className="text-sm font-semibold text-text-primary">{project.metric}</span>
            {project.domain && (
              <span className="hidden font-mono text-[10px] text-text-tertiary sm:inline">
                {project.domain}
              </span>
            )}
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-accent/10 bg-bg-darker/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-text-tertiary"
              >
                {tech}
              </span>
            ))}
          </div>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link mt-auto inline-flex w-fit items-center gap-2 text-sm font-bold text-accent no-underline transition-colors hover:text-accent-secondary"
            >
              {project.linkLabel ?? "Ver más"}
              <span className="transition-transform duration-300 ease-out group-hover/link:translate-x-1 group-hover/link:-translate-y-0.5">
                ↗
              </span>
            </a>
          )}
        </div>

        <div
          className={`relative flex items-center border-t border-accent/10 bg-bg-darker/50 p-6 sm:p-8 md:border-t-0 ${
            reversed ? "md:order-1 md:border-r" : "md:border-l"
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{ backgroundImage: glow }}
          />
          <div className="relative w-full">
            <WorkPreview variant={project.preview} domain={project.domain} />
          </div>
        </div>
      </div>
    </TiltCard>
  )
}

export default function Projects() {
  const featured = projects.filter((project) => project.featured)
  const rest = projects.filter((project) => !project.featured)

  return (
    <section id="projects" className="py-16 sm:py-24 px-6 sm:px-8 max-w-7xl mx-auto">
      <Reveal>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle eyebrow="04 · Proyectos" className="">
            Resultados, no solo código
          </SectionTitle>
          <p className="max-w-sm text-sm text-text-secondary sm:text-right">
            Productos y proyectos reales: casos en producción con impacto medible y productos en
            construcción.
          </p>
        </div>
      </Reveal>

      <div className="space-y-5">
        {featured.map((project, index) => (
          <Reveal key={project.title} direction="up" delay={index * 40}>
            <FeaturedCase project={project} index={index} />
          </Reveal>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((project, index) => (
          <Reveal key={project.title} delay={index * 70} className="h-full">
            <TiltCard
              maxTilt={4}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-accent/10 bg-surface/40 p-6 transition-colors duration-300 hover:border-accent/35"
            >
              <div className="mb-7 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
                <span className="text-accent">{project.category}</span>
                <span className="text-text-tertiary">
                  {String(index + featured.length + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="mb-2 font-display text-2xl font-extrabold text-accent sm:text-3xl">
                <CountUp value={project.metric} />
              </p>
              <h3 className="mb-2 text-lg font-bold text-text-primary transition-colors duration-300 group-hover:text-accent">
                {project.title}
              </h3>
              <p className="mb-6 flex-1 text-sm text-text-secondary">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-accent/10 bg-bg-darker/40 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-text-tertiary transition-colors duration-300 group-hover:border-accent/20 group-hover:text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-bold text-accent no-underline transition-colors hover:text-accent-secondary"
                >
                  {project.linkLabel ?? "Ver más"} ↗
                </a>
              )}

              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-accent to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120} className="mt-10 flex justify-center">
        <a
          href="https://github.com/afcanop"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full border border-accent/20 px-6 py-3 text-sm font-semibold text-text-primary no-underline transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
        >
          Ver más trabajo en GitHub
          <span className="transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-0.5">
            ↗
          </span>
        </a>
      </Reveal>
    </section>
  )
}
