import type { SkillCategory } from "@/types"

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    note: "Interfaces rápidas, accesibles y responsivas con Angular, React y TypeScript.",
    skills: ["Angular", "React", "React Native", "TypeScript", "JavaScript", "HTML5", "CSS3", "RxJS"],
  },
  {
    title: "Backend",
    note: "APIs y servicios robustos con Python, PHP y Node.js.",
    skills: ["Python", "Django", "FastAPI", "PHP", "Laravel", "Symfony", "Node.js"],
  },
  {
    title: "APIs e integración",
    note: "Diseño y consumo de servicios REST y GraphQL con autenticación segura.",
    skills: ["APIs REST", "GraphQL", "JWT", "Postman", "Insomnia"],
  },
  {
    title: "Bases de datos",
    note: "Modelado y consulta en motores relacionales y NoSQL.",
    skills: ["PostgreSQL", "MySQL", "MariaDB", "SQL Server", "MongoDB"],
  },
  {
    title: "Infraestructura & DevOps",
    note: "Despliegues reproducibles en VPS, contenedores y CDN.",
    skills: ["Linux", "Docker", "Nginx", "DigitalOcean", "Cloudflare", "Git", "Bash"],
  },
  {
    title: "Herramientas & IA",
    note: "Editor, terminal y agentes de IA que uso para construir y revisar código.",
    skills: ["VS Code", "SSH", "OpenCode", "Claude", "ChatGPT", "Codex"],
  },
  {
    title: "Cómo trabajo",
    note: "Código limpio, revisión entre pares y entregas iterativas.",
    skills: ["Clean Code", "Code Review", "Scrum", "Automatización", "Testing"],
  },
]
