"use client"

import { education } from "@/data/education"
import Reveal from "@/components/ui/Reveal"
import SectionTitle from "@/components/ui/SectionTitle"

const highlights = [
  { value: "8+ años", label: "desarrollando software empresarial" },
  { value: "APIs", label: "REST y GraphQL, datos SQL/NoSQL y automatización" },
  { value: "Ágil", label: "equipos Scrum, code review y Clean Code" },
]

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 px-6 sm:px-8 max-w-7xl mx-auto">
      <Reveal>
        <SectionTitle eyebrow="01 · Sobre mí">Código robusto, entregas claras</SectionTitle>
      </Reveal>

      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        {highlights.map((h, index) => (
          <Reveal key={h.value} delay={index * 90} className="h-full">
            <div className="group relative h-full overflow-hidden rounded-xl border border-accent/10 bg-surface/30 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-surface/60">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="text-2xl font-display font-extrabold text-accent mb-1 transition-transform duration-300 group-hover:translate-x-0.5">
                {h.value}
              </div>
              <p className="text-sm text-text-secondary">{h.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={180}>
        <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm">
          {education.map((edu) => (
            <div key={edu.title}>
              <p className="font-semibold text-text-primary">{edu.title}</p>
              <p className="text-text-tertiary">
                {edu.institution} · {edu.period.slice(-4)}
              </p>
            </div>
          ))}
          <div>
            <p className="font-semibold text-text-primary">Español</p>
            <p className="text-text-tertiary">Nativo</p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
