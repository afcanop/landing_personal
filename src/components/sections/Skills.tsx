"use client"

import type { ReactNode } from "react"
import { skillCategories } from "@/data/skills"
import Reveal from "@/components/ui/Reveal"
import SectionTitle from "@/components/ui/SectionTitle"

const ICON_BASE = "https://raw.githubusercontent.com/devicons/devicon/master/icons"

const devicons: Record<string, string> = {
  Angular: "angular/angular-original",
  TypeScript: "typescript/typescript-original",
  RxJS: "rxjs/rxjs-original",
  React: "react/react-original",
  "React Native": "react/react-original",
  JavaScript: "javascript/javascript-original",
  HTML5: "html5/html5-original",
  CSS3: "css3/css3-original",
  Python: "python/python-original",
  Django: "django/django-plain",
  FastAPI: "fastapi/fastapi-original",
  PHP: "php/php-original",
  Laravel: "laravel/laravel-original",
  Symfony: "symfony/symfony-original",
  "Node.js": "nodejs/nodejs-original",
  GraphQL: "graphql/graphql-plain",
  Postman: "postman/postman-original",
  Insomnia: "insomnia/insomnia-original",
  MySQL: "mysql/mysql-original",
  PostgreSQL: "postgresql/postgresql-original",
  MariaDB: "mariadb/mariadb-original",
  MongoDB: "mongodb/mongodb-original",
  "SQL Server": "microsoftsqlserver/microsoftsqlserver-plain",
  Docker: "docker/docker-original",
  "DigitalOcean": "digitalocean/digitalocean-original",
  Nginx: "nginx/nginx-original",
  Cloudflare: "cloudflare/cloudflare-original",
  Git: "git/git-original",
  Linux: "linux/linux-original",
  Bash: "bash/bash-original",
  "VS Code": "vscode/vscode-original",
}

const brandIcons: Record<string, string> = {
  OpenCode: "https://cdn.simpleicons.org/opencode/94A3B8",
  Claude: "https://cdn.simpleicons.org/claude/94A3B8",
  JWT: "https://cdn.simpleicons.org/jsonwebtokens/94A3B8",
}

const glyphClass =
  "h-4 w-4 shrink-0 text-accent transition-transform duration-300 ease-out group-hover:scale-125 group-hover:rotate-12"

const lineIcons: Record<string, ReactNode> = {
  "APIs REST": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={glyphClass} aria-hidden="true">
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="M8.2 10.8 15.8 6.2M8.2 13.2l7.6 4.6" />
    </svg>
  ),
  "Clean Code": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={glyphClass} aria-hidden="true">
      <polyline points="9 7 4 12 9 17" />
      <polyline points="15 7 20 12 15 17" />
      <line x1="13" y1="5" x2="11" y2="19" />
    </svg>
  ),
  "Code Review": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={glyphClass} aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-3.6-3.6" />
      <path d="m8.3 11.2 1.8 1.8 3.5-3.7" />
    </svg>
  ),
  Scrum: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={glyphClass} aria-hidden="true">
      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
      <polyline points="21 3 21 9 15 9" />
    </svg>
  ),
  Automatización: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={glyphClass} aria-hidden="true">
      <polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" />
    </svg>
  ),
  SSH: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={glyphClass} aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="m6.5 10 2.5 2-2.5 2" />
      <line x1="12" y1="14" x2="15.5" y2="14" />
    </svg>
  ),
  Testing: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={glyphClass} aria-hidden="true">
      <path d="M9 3h6" />
      <path d="M10 3v5.5L5.5 17a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 8.5V3" />
      <path d="M7.5 14h9" />
    </svg>
  ),
  ChatGPT: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={glyphClass} aria-hidden="true">
      <path d="M12 3l1.8 4.6L18.5 9l-4.7 1.8L12 15l-1.8-4.2L5.5 9l4.7-1.4z" />
      <path d="M18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z" />
    </svg>
  ),
  Codex: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={glyphClass} aria-hidden="true">
      <polyline points="8 7 3 12 8 17" />
      <polyline points="16 7 21 12 16 17" />
      <line x1="13.5" y1="5" x2="10.5" y2="19" />
    </svg>
  ),
}

function SkillGlyph({ skill }: { skill: string }) {
  const devicon = devicons[skill]

  if (devicon) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`${ICON_BASE}/${devicon}.svg`}
        alt=""
        width={16}
        height={16}
        loading="lazy"
        className="transition-transform duration-300 ease-out group-hover:scale-125 group-hover:rotate-12"
      />
    )
  }

  const brand = brandIcons[skill]

  if (brand) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={brand}
        alt=""
        width={16}
        height={16}
        loading="lazy"
        className="transition-transform duration-300 ease-out group-hover:scale-125 group-hover:rotate-12"
      />
    )
  }

  return lineIcons[skill] ?? null
}

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24 px-6 sm:px-8 max-w-7xl mx-auto">
      <Reveal>
        <SectionTitle eyebrow="03 · Stack">Con qué construyo</SectionTitle>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {skillCategories.map((category, index) => {
          const isWide = index === skillCategories.length - 1 && skillCategories.length % 2 === 1

          return (
            <Reveal
              key={category.title}
              delay={index * 80}
              className={`h-full ${isWide ? "sm:col-span-2" : ""}`}
            >
              <div className="group/card h-full rounded-xl border border-accent/10 bg-surface/20 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-surface/40">
                <h3 className="text-xs font-mono uppercase tracking-widest text-accent mb-4">
                  {category.title}
                </h3>
                {category.note && (
                  <p className="mb-4 max-w-xl text-sm text-text-secondary">{category.note}</p>
                )}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="group bg-surface text-text-primary px-3 py-1.5 rounded-md text-sm inline-flex items-center gap-2 transition-all duration-200 ease-out cursor-default hover:-translate-y-0.5 hover:shadow-md hover:shadow-accent/20 hover:ring-1 hover:ring-accent/40 active:scale-95"
                    >
                      <SkillGlyph skill={skill} />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
