import { useEffect, useRef } from 'react'
import animationSource from '../../animation.css?raw'

declare global {
  interface Window {
    __ANIM_WORKSHOP_BOOTSTRAPPED__?: boolean
  }
}

function sliceBetween(source: string, openTag: string, closeTag: string) {
  const start = source.indexOf(openTag)
  if (start === -1) return null
  const end = source.indexOf(closeTag, start + openTag.length)
  if (end === -1) return null
  return source.slice(start + openTag.length, end)
}

export default function AnimationWorkshop() {
  const hostRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    if (window.__ANIM_WORKSHOP_BOOTSTRAPPED__) return
    window.__ANIM_WORKSHOP_BOOTSTRAPPED__ = true

    // Extract <style>, <body> markup, and the big <script> block
    const styleContent = sliceBetween(animationSource, '<style>', '</style>')
    const bodyContent = sliceBetween(animationSource, '<body>', '</body>')
    const scriptContent = sliceBetween(animationSource, '<script>', '</script>')

    if (!styleContent || !bodyContent || !scriptContent) {
      host.textContent =
        'Failed to parse animation.css. Make sure it contains <style>, <body>, and <script> tags.'
      return
    }

    // Fonts (and any other stylesheet links) live in the <head> of the original file.
    // Parse the document once to clone those links into the real page <head>.
    try {
      const doc = new DOMParser().parseFromString(animationSource, 'text/html')
      doc.head.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
        const href = link.getAttribute('href')
        if (!href) return
        if (document.head.querySelector(`link[href="${href}"]`)) return
        document.head.appendChild(link.cloneNode(true))
      })
    } catch {
      // If parsing fails, the CSS still applies (fonts just fall back).
    }

    // Inject CSS first so layout/animations are correct.
    const styleEl = document.createElement('style')
    styleEl.setAttribute('data-anim-workshop', '1')
    styleEl.textContent = styleContent
    document.head.appendChild(styleEl)

    // Some of the original markup includes a <script> tag at the end of <body>.
    // That script must NOT be embedded via innerHTML (it won't execute, and it
    // can also confuse the DOM). We inject it separately below.
    const bodyMarkup = bodyContent.replace(
      /<script>[\s\S]*?<\/script>\s*$/,
      '',
    )

    // Ensure the injected scenes can cover the viewport even if the React
    // template's `#root` styles are still present.
    host.style.position = 'fixed'
    host.style.inset = '0'
    host.style.overflow = 'hidden'

    // Inject HTML markup (elements with ids/classes) next.
    host.innerHTML = bodyMarkup

    // Execute the original script after the DOM exists.
    const scriptEl = document.createElement('script')
    scriptEl.setAttribute('data-anim-workshop', '1')
    scriptEl.textContent = scriptContent
    document.body.appendChild(scriptEl)

    return () => {
      // Keep the original script running for the user session; in practice, this
      // app is not unmounted. We still remove injected elements when possible.
      styleEl.remove()
      scriptEl.remove()
    }
  }, [])

  return <div ref={hostRef} />
}

