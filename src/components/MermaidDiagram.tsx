import { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'

/**
 * @file Lazy-loaded Mermaid diagram renderer.
 * Mermaid (~500KB) is dynamically imported only when a diagram first mounts,
 * keeping it out of the initial bundle. Re-renders on theme change, reading
 * the live CSS theme tokens so the diagram matches dark/light/navy.
 *
 * securityLevel is 'loose' (enables <br/> line breaks in labels). This is safe
 * here because every diagram's source is authored statically in src/data — the
 * app has no user-generated content feeding into Mermaid.
 */

let mermaidPromise: Promise<typeof import('mermaid')> | null = null
function loadMermaid() {
  if (!mermaidPromise) mermaidPromise = import('mermaid')
  return mermaidPromise
}

/** Read a CSS custom property off <html>. */
function cssVar(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback
  const v = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim()
  return v || fallback
}

let idCounter = 0

export function MermaidDiagram({ code }: { code: string }) {
  const { theme } = useApp()
  const [svg, setSvg] = useState('')
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    setFailed(false)

    loadMermaid()
      .then(({ default: mermaid }) => {
        const surface = cssVar('--surface-raised', '#171a1f')
        const bg = cssVar('--surface', '#111317')
        const text = cssVar('--text', '#e6e8eb')
        const textMuted = cssVar('--text-muted', '#8b9099')
        const border = cssVar('--border-strong', '#2f333b')
        const accent = cssVar('--accent', '#f98a06')

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'loose',
          theme: 'base',
          fontFamily:
            '"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace',
          themeVariables: {
            background: bg,
            primaryColor: surface,
            primaryTextColor: text,
            primaryBorderColor: border,
            secondaryColor: bg,
            tertiaryColor: bg,
            mainBkg: surface,
            nodeBorder: border,
            lineColor: textMuted,
            textColor: text,
            clusterBkg: bg,
            clusterBorder: border,
            edgeLabelBackground: bg,
            tertiaryTextColor: accent,
          },
        })

        return mermaid.render(`mmd-${++idCounter}`, code)
      })
      .then(({ svg }) => {
        if (!cancelled) setSvg(svg)
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })

    return () => {
      cancelled = true
    }
  }, [code, theme])

  if (failed) {
    return (
      <div className="border border-dashed border-border bg-surface-raised p-4 font-mono text-[11px] text-text-faint">
        {'// diagram failed to render'}
      </div>
    )
  }

  if (!svg) {
    return (
      <div className="flex items-center justify-center border border-dashed border-border bg-surface-raised p-8 font-mono text-[11px] text-text-faint">
        {'rendering…'}
      </div>
    )
  }

  return (
    <div
      className="mermaid-diagram overflow-x-auto border border-border bg-surface-raised p-4 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
