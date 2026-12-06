export interface Experience {
  title: string
  company: string
  period: string
  achievements: string[]
}

export interface SkillCategory {
  title: string
  skills: string[]
  note?: string
}

export type ProjectStatusTone = "live" | "progress"

export type ProjectPreview = "route" | "automation"

export interface Project {
  category: string
  title: string
  description: string
  metric: string
  tech: string[]
  link?: string
  linkLabel?: string
  featured?: boolean
  status?: string
  statusTone?: ProjectStatusTone
  summary?: string[]
  domain?: string
  preview?: ProjectPreview
}

export interface Stat {
  number: string
  label: string
}

export interface Education {
  title: string
  institution: string
  period: string
  location: string
}

export interface Reference {
  name: string
  title: string
  phone: string
}

export interface Language {
  name: string
  level: string
}
