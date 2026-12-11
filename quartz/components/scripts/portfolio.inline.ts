/**
 * Portfolio behaviours:
 * - footer links open in a new tab
 * - any element with `data-copy="text"` copies that text to the clipboard on click
 */

function openFooterLinksInNewTab() {
  document.querySelectorAll<HTMLAnchorElement>("footer a[href^='http']").forEach((a) => {
    a.target = "_blank"
    a.rel = "noopener noreferrer"
  })
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    // fallback for non-secure contexts
    const ta = document.createElement("textarea")
    ta.value = text
    ta.style.position = "fixed"
    ta.style.opacity = "0"
    document.body.appendChild(ta)
    ta.select()
    document.execCommand("copy")
    ta.remove()
  }
}

if (!(window as any).__portfolioCopyBound) {
  ;(window as any).__portfolioCopyBound = true
  document.addEventListener("click", async (e) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>("[data-copy]")
    if (!el) return
    e.preventDefault()
    await copyText(el.dataset.copy ?? "")
    el.classList.add("copied")
    window.setTimeout(() => el.classList.remove("copied"), 1500)
  })
}

document.addEventListener("nav", openFooterLinksInNewTab)
openFooterLinksInNewTab()

/**
 * Videos marked `data-autoplay` play (muted, looping) while at least half of them is on screen,
 * and pause when scrolled away. Browsers only allow autoplay when muted.
 */
function setupViewportAutoplay() {
  const videos = document.querySelectorAll<HTMLVideoElement>("video[data-autoplay]")
  if (!videos.length || !("IntersectionObserver" in window)) return
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement
        if (entry.isIntersecting) {
          video.muted = true
          void video.play().catch(() => {})
        } else {
          video.pause()
        }
      }
    },
    { threshold: 0.5 },
  )
  videos.forEach((v) => {
    if (v.dataset.observed) return
    v.dataset.observed = "1"
    v.muted = true
    v.loop = true
    v.playsInline = true
    observer.observe(v)
  })
}

setupViewportAutoplay()
document.addEventListener("nav", setupViewportAutoplay)
