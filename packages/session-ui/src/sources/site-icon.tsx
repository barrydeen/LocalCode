import type { SiteIconMode } from "./experiment"

// The project avatar colours, so a site's tile reads like the rest of the app's letter tiles in light and dark.
const colors = ["orange", "yellow", "cyan", "green", "red", "pink", "blue", "purple"]

/** Always renders a local letter tile without fetching third-party favicons. */
export function SiteIcon(props: { site: string; host: string; mode: SiteIconMode }) {
  return (
    <span
      data-component="site-icon"
      aria-hidden="true"
      style={{
        "--site-icon-bg": `var(--v2-avatar-bg-${colors[hash(props.site) % colors.length]})`,
      }}
    >
      {letter(props.site)}
    </span>
  )
}

function letter(site: string) {
  return Array.from(site)[0]?.toUpperCase() ?? ""
}

// FNV-1a, so a site keeps its colour everywhere it shows.
function hash(value: string) {
  return Array.from(value).reduce((sum, char) => Math.imul(sum ^ char.codePointAt(0)!, 16777619) >>> 0, 2166136261)
}
