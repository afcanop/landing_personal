"use client"

import { useState } from "react"
import { experiences } from "@/data/experience"
import Reveal from "@/components/ui/Reveal"
import SectionTitle from "@/components/ui/SectionTitle"

export default function Experience() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="experience" className="py-16 sm:py-24 px-6 sm:px-8 max-w-7xl mx-auto">
      <Reveal>
        <SectionTitle eyebrow="02 · Experiencia">Dónde he trabajado</SectionTitle>
      </Reveal>

      <div className="border-t border-accent/10 max-w-3xl">
        {experiences.map((exp, i) => {
          const open = openIndex === i
          return (
            <Reveal key={exp.company} delay={i * 60}>
              <div className="group/exp relative border-b border-accent/10">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-px origin-top scale-y-0 bg-accent transition-transform duration-500 ease-out group-hover/exp:scale-y-100"
                />
                <button
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  aria-expanded={open}
                  className="w-full flex items-center justify-between gap-4 px-3 py-5 text-left cursor-pointer bg-transparent border-none rounded-lg transition-colors duration-300 group-hover/exp:bg-surface/30"
                >
                  <span>
                    <span className="block text-lg font-bold text-text-primary group-hover/exp:text-accent transition-colors">
                      {exp.company}
                    </span>
                    <span className="block text-sm text-text-secondary">{exp.title}</span>
                  </span>
                  <span className="flex items-center gap-4 shrink-0">
                    <span className="font-mono text-xs text-text-tertiary">{exp.period}</span>
                    <span
                      className={`text-accent text-xl leading-none transition-transform duration-300 ${
                        open ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <ul className="overflow-hidden list-none space-y-2">
                    {exp.achievements.map((ach) => (
                      <li
                        key={ach}
                        className="text-sm text-text-secondary pl-8 relative before:content-[''] before:absolute before:left-3 before:top-[0.55em] before:w-1.5 before:h-1.5 before:bg-accent before:rounded-full last:mb-5 transition-colors hover:text-text-primary"
                      >
                        {ach}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
