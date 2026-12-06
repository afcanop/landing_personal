"use client"

import type { ProjectPreview } from "@/types"
import { useInView } from "@/hooks/useInView"

const BARS = [42, 64, 48, 78, 56, 88, 68, 96, 74, 86, 60, 92]

const flow = [
  { label: "Lead capturado", meta: "Formulario web" },
  { label: "Datos sincronizados", meta: "CRM" },
  { label: "Seguimiento enviado", meta: "Email automático" },
]

const routeLegs = [
  { mode: "Moto", meta: "Tramo inicial · 4.2 km", value: "12 min" },
  { mode: "Caminata", meta: "Enlace peatonal · 480 m", value: "6 min" },
  { mode: "Auto", meta: "Tramo final · 9.1 km", value: "18 min" },
]

interface WorkPreviewProps {
  variant?: ProjectPreview
  domain?: string
}

export default function WorkPreview({ variant = "automation", domain }: WorkPreviewProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.25 })
  const isRoute = variant === "route"
  const urlText = domain ?? (isRoute ? "rut · acceso privado" : "neuronix.com.co")

  return (
    <div ref={ref} className="w-full max-w-md mx-auto">
      <span className="sr-only">
        {isRoute
          ? "Vista conceptual del planificador de rutas multimodales de RUT."
          : "Vista previa del panel de automatización de Neuronix."}
      </span>
      <div
        aria-hidden="true"
        className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0A0D17] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.85)] transition-transform duration-500 ease-out group-hover:scale-[1.02] group-hover:-rotate-[0.6deg]"
      >
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <div className="ml-3 min-w-0 flex-1 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[10px] text-slate-400">
            {urlText}
          </div>
          <span className="font-mono text-[10px] text-slate-600">↗</span>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                {isRoute ? "Planificación de viaje" : "Panel de automatización"}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-200">
                {isRoute ? "Ruta multimodal" : "Flujos activos"}
              </p>
            </div>
            {isRoute ? (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-400/20 bg-amber-400/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                En construcción
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                En vivo
              </span>
            )}
          </div>

          {isRoute ? (
            <div className="space-y-2">
              {routeLegs.map((leg, index) => (
                <div
                  key={leg.mode}
                  className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 transition-colors duration-300 group-hover:border-accent/20"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? "none" : "translateY(8px)",
                    transition: "opacity 500ms ease, transform 500ms ease, border-color 300ms",
                    transitionDelay: `${150 + index * 120}ms`,
                  }}
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 font-mono text-[10px] text-accent">
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-medium text-slate-300">
                      {leg.mode}
                    </span>
                    <span className="block font-mono text-[10px] text-slate-500">{leg.meta}</span>
                  </span>
                  <span className="font-mono text-[10px] text-accent">{leg.value}</span>
                </div>
              ))}
              <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Total estimado
                </span>
                <span className="font-mono text-xs font-semibold text-accent-secondary">
                  36 min
                </span>
              </div>
            </div>
          ) : (
            <>
              <div className="h-24 rounded-lg border border-white/5 bg-white/[0.02] p-3">
                <div className="flex h-full items-end gap-1.5">
                  {BARS.map((height, index) => (
                    <span
                      key={index}
                      className={`flex-1 origin-bottom rounded-t-sm ${
                        index === BARS.length - 1 ? "bg-accent-secondary" : "bg-accent"
                      } ${index % 3 === 0 ? "opacity-50" : "opacity-80"}`}
                      style={{
                        height: inView ? `${height}%` : "6%",
                        transition: "height 900ms cubic-bezier(0.22, 1, 0.36, 1)",
                        transitionDelay: `${index * 55}ms`,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                {flow.map((step, index) => (
                  <div
                    key={step.label}
                    className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 transition-colors duration-300 group-hover:border-accent/20"
                    style={{
                      opacity: inView ? 1 : 0,
                      transform: inView ? "none" : "translateY(8px)",
                      transition: "opacity 500ms ease, transform 500ms ease, border-color 300ms",
                      transitionDelay: `${450 + index * 120}ms`,
                    }}
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        className="h-3 w-3"
                        aria-hidden="true"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-medium text-slate-300">
                        {step.label}
                      </span>
                      <span className="block font-mono text-[10px] text-slate-500">{step.meta}</span>
                    </span>
                    <span className="font-mono text-[10px] text-emerald-400/80">OK</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <p
        aria-hidden="true"
        className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-text-tertiary"
      >
        {isRoute ? "Vista conceptual · RUT (proyecto privado)" : `Sitio en producción · ${urlText}`}
      </p>
    </div>
  )
}
