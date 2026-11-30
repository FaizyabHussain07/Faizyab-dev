import Image from 'next/image'

import type { Project } from '@/lib/types'

function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()
}

/**
 * A product logo on a dark tile. When no logo file has been captured, the
 * product's initials stand in; no generic icon is used as a logo.
 */
export function ProductLogo({
  project,
  size = 44,
}: {
  project: Project
  size?: number
}) {
  return (
    <span
      className="logo-tile"
      style={{ height: size, width: size }}
      aria-hidden={project.logo ? undefined : true}
    >
      {project.logo ? (
        <Image
          src={project.logo}
          alt={`${project.name} logo`}
          width={size}
          height={size}
          sizes={`${size}px`}
          className="h-full w-full object-contain p-1.5"
        />
      ) : (
        <span className="font-serif text-sm font-medium text-paper/90">
          {initials(project.name)}
        </span>
      )}
    </span>
  )
}
