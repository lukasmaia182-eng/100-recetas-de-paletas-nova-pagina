"use client"

import { useEffect } from "react"

const UTMIFY_PIXEL_ID = "68ba4e3890051470f2e059f1"
const CLARITY_PROJECT_ID = "tin4511ldw"

type ClarityStub = ((...args: unknown[]) => void) & { q?: unknown[][] }
type TrackerWindow = Window & { pixelId?: string; clarity?: ClarityStub }

function appendScript(id: string, src: string, attrs: Record<string, string> = {}) {
  if (document.getElementById(id)) return
  const script = document.createElement("script")
  script.id = id
  script.src = src
  script.async = true
  script.defer = true
  Object.entries(attrs).forEach(([name, value]) => script.setAttribute(name, value))
  document.head.appendChild(script)
}

// Mesmos scripts de terceiros que a página de referência (pv11) carrega no cliente.
export function Pv11Trackers() {
  useEffect(() => {
    const trackerWindow = window as TrackerWindow

    appendScript("pv11-utmify-utms", "https://cdn.utmify.com.br/scripts/utms/latest.js", {
      "data-utmify-prevent-xcod-sck": "",
      "data-utmify-prevent-subids": "",
    })

    if (!document.getElementById("pv11-utmify-pixel")) {
      trackerWindow.pixelId = UTMIFY_PIXEL_ID
      appendScript("pv11-utmify-pixel", "https://cdn.utmify.com.br/scripts/pixel/pixel.js")
    }

    if (!document.getElementById("pv11-clarity")) {
      if (!trackerWindow.clarity) {
        const stub: ClarityStub = (...args: unknown[]) => {
          stub.q = stub.q ?? []
          stub.q.push(args)
        }
        stub.q = []
        trackerWindow.clarity = stub
      }
      appendScript("pv11-clarity", `https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`)
    }
  }, [])

  return null
}
