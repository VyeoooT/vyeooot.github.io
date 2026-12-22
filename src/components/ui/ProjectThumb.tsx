import { useState } from "react"
import { Archive, Globe } from "lucide-react"
import { FigmaIcon } from "./BrandIcons"
import { COPY } from "../../data/content"
import type { ThuyThuProject } from "../../data/content"
import type { Locale } from "../../hooks/useLanguage"
import { getHostLabel } from "../../utils/url"

interface ProjectThumbProps {
  project: ThuyThuProject
  locale: Locale
  className?: string
  priority?: boolean
}

export function ProjectThumb({ project, locale, className = "", priority = false }: ProjectThumbProps) {
  const [errored, setErrored] = useState(false)
  const showImage = Boolean(project.screenshot) && !errored

  if (showImage && project.screenshot) {
    return (
      <img
        src={project.screenshot}
        alt={`${project.name} homepage preview`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onError={() => setErrored(true)}
        className={`h-full w-full object-cover object-top ${className}`}
      />
    )
  }

  const FallbackIcon = project.status === "figma" ? FigmaIcon : project.status === "archive" ? Archive : Globe
  const subtitle =
    project.status === "figma"
      ? COPY.showcase.openFigma[locale]
      : project.status === "archive"
        ? COPY.showcase.noPublicLink[locale]
        : COPY.showcase.captureUnavailable[locale]
  const host = getHostLabel(project.liveUrl || project.demoUrl)

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F2F2F5] to-[#E8E8ED] px-6 text-center ${className}`}
    >
      <FallbackIcon className="mb-3 h-6 w-6 text-[#6E6E73]" strokeWidth={1.5} />
      <p className="font-mono text-[11px] font-medium tabular-nums text-[#59595E]">
        {project.code} · {project.year}
      </p>
      <p className="mt-1 line-clamp-2 text-[15px] font-semibold tracking-[-0.01em] text-ink">
        {project.name}
      </p>
      <p className="mt-1 text-[12px] text-[#59595E]">{host || subtitle}</p>
    </div>
  )
}
