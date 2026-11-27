"use client"

// F1 Championship Ignition Preloader — Red Bull RB19 & Telemetry Edition
// Adapted from the Skeleton Key Preloader with identical spring physics,
// drag mechanics, camera dive, and timed typographic assembly.
//
// The lock & key is reimagined as an F1 Quick-Release Steering Wheel & Ignition Hub:
// - A carbon & titanium F1 steering wheel / ignition key drops in on a spring
// - The dial is an F1 telemetry tachometer / RPM progress dial with sector ticks
// - At 100%, the wheel aligns with the steering column hub, slides in with a snap,
//   turns a quarter turn, the shift lights flash green, and the camera dives
//   through into the cockpit / portfolio.

import * as React from "react"

export type F1MetalTheme = "gold" | "titanium" | "redbull" | "carbon"

export interface F1PreloaderProps {
  children?: React.ReactNode
  loop?: boolean
  progress?: number
  durationMs?: number
  unlock?: "auto" | "key"
  greeting?: string
  word?: string
  tags?: string[]
  name?: string
  aboutLabel?: string
  about?: string[]
  links?: string[]
  signature?: string
  release?: string
  metal?: F1MetalTheme
  paper?: string
  ink?: string
  hud?: boolean
  fontHref?: string | null
  height?: string
  onComplete?: () => void
  className?: string
}

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Caveat:wght@500&family=Fleur+De+Leah&family=Space+Grotesk:wght@400;500;700&family=Space+Mono:wght@400;700&display=swap"

const FONT_PROBES = ['500 1em "Space Grotesk"', '400 1em "Space Grotesk"', '700 1em "Space Grotesk"', '400 1em "Space Mono"']

const METALS: Record<F1MetalTheme, { stops: string[]; light: string; edge: string }> = {
  gold: { stops: ["#4a2c06", "#9c6a1a", "#e9bf55", "#fff1b8", "#f0c75e", "#ffd100", "#6b440c"], light: "#fff3d1", edge: "#ffd100" },
  titanium: { stops: ["#1c2026", "#4a5260", "#9aa4b2", "#ffffff", "#b8c2d0", "#5c6676", "#22262e"], light: "#00f0ff", edge: "#00f0ff" },
  redbull: { stops: ["#2d070b", "#7a1118", "#e10600", "#ff6b6b", "#ffd100", "#a81116", "#1a080a"], light: "#ffffff", edge: "#ff4d4d" },
  carbon: { stops: ["#0f1115", "#242832", "#3a4050", "#566074", "#303644", "#181b22", "#0a0c0e"], light: "#ffd100", edge: "#ffd100" },
}

const BOARD_W = 1200
const BOARD_H = 680
const FOCUS = { x: 630, y: 336 }
const LOCK = { x: 520, y: 362 }
const HOLE = { x: 520, y: 354, r: 12 }
const REST = { x: 470, y: 506, r: 37, s: 1 }
const INSERT = { x: HOLE.x, y: HOLE.y, r: 0, s: 0.65 }
const KEY_TIP = { x: 70, y: 392 }
const SLIDE = 44

const MIN_LOAD_MS = 2800
const SETTLE_MS = 1000
const INSERT_MS = 1180
const TURN_MS = 820
const OPEN_MS = 1500
const AFTER_MS = 1700

const AT = { greet: 1, key: 6, sup: 14, mono: 24, tag: 33, script: 43, blob: 53, clock: 57, about: 64, sig: 78 }

export function skpClamp01(v: number) { return v < 0 ? 0 : v > 1 ? 1 : v }
export function skpSimulated(t: number) {
  const k = skpClamp01(t)
  if (k >= 1) return 100
  const ease = 1 - Math.pow(1 - k, 2.4)
  const stall = 0.035 * Math.sin(k * Math.PI * 3) * Math.sin(k * Math.PI)
  return Math.max(0, Math.min(100, (ease * 0.82 + k * 0.18 - stall) * 100))
}
export function skpPad(pct: number) {
  const n = Math.max(0, Math.min(100, Math.floor(pct)))
  return (n < 10 ? "00" : n < 100 ? "0" : "") + n
}
export function skpVersion(pct: number, release: string) {
  if (pct >= 100) return release
  return "0." + Math.max(0, Math.min(9, Math.floor(pct / 10)))
}
export function skpSplit(word: string) {
  const w = Array.from(word.replace(/\s+/g, ""))
  return {
    pixel: (w[0] || "P").toUpperCase(),
    sup: w[1] || "",
    mono: w.slice(2, 4).join(""),
    script: w.slice(4).join(""),
  }
}

const SKP_FONT: Record<string, string> = {
  A: "01110100011000111111100011000110001", B: "11110100011000111110100011000111110",
  C: "01110100011000010000100001000101110", D: "11110100011000110001100011000111110",
  E: "11111100001000011110100001000011111", F: "11111100001000011110100001000010000",
  G: "01110100011000010111100011000101111", H: "10001100011000111111100011000110001",
  I: "01110001000010000100001000010001110", J: "00111000100001000010000101001001100",
  K: "10001100101010011000101001001010001", L: "10000100001000010000100001000011111",
  M: "10001110111010110101100011000110001", N: "10001100011100110101100111000110001",
  O: "01110100011000110001100011000101110", P: "11110100011000111110100001000010000",
  Q: "01110100011000110001101011001001101", R: "11110100011000111110101001001010001",
  S: "01111100001000001110000010000111110", T: "11111001000010000100001000010000100",
  U: "10001100011000110001100011000101110", V: "10001100011000110001100010101000100",
  W: "10001100011000110101101011010101010", X: "10001100010101000100010101000110001",
  Y: "10001100010101000100001000010000100", Z: "11111000010001000100010001000011111",
  "1": "00100011000010000100001000010001110", "7": "11111000010001000100010000100001000"
}

export function skpGlyph(ch: string) {
  const bits = SKP_FONT[ch.toUpperCase()] || "11111111111111111111111111111111111"
  const rows: string[] = []
  for (let r = 0; r < 7; r++) {
    const row = bits.slice(r * 5, r * 5 + 5) + "0"
    let out = ""
    for (let c = 0; c < 6; c++) out += row[c] === "1" || (c > 0 && row[c - 1] === "1") ? "1" : "0"
    rows.push(out)
  }
  return rows
}

export function skpRand(seed: number) {
  let a = seed >>> 0
  return function () {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function skpPixels(rows: string[], from: number, to: number) {
  const rand = skpRand(7)
  const cells: { col: number; row: number; at: number }[] = []
  rows.forEach((line, row) => {
    for (let col = 0; col < line.length; col++) if (line[col] === "1") cells.push({ col, row, at: row + col * 0.12 + rand() * 1.4 })
  })
  const order = cells.slice().sort((a, b) => a.at - b.at)
  const n = order.length
  order.forEach((c, i) => { c.at = n <= 1 ? from : from + ((to - from) * i) / (n - 1) })
  return cells
}

export function skpFit(w: number, h: number) {
  if (!(w > 0) || !(h > 0)) return 1
  return Math.max(0.3, Math.min(1.7, w / 820, h / 590))
}

export function skpZoomMax(w: number, h: number, s: number, r: number) {
  const half = Math.sqrt(w * w + h * h) / 2
  return Math.max(1, (half * 1.08) / (r * Math.max(0.01, s)))
}

export function skpToKey(px: number, py: number, x: number, y: number, r: number, s: number, tipX: number, tipY: number) {
  const a = (r * Math.PI) / 180
  const dx = (px - x) / s
  const dy = (py - y) / s
  return { x: tipX + dx * Math.cos(a) + dy * Math.sin(a), y: tipY - dx * Math.sin(a) + dy * Math.cos(a) }
}

export function skpHole(g: number) {
  const cx = 520, cy = 354, r = 12 + g, hx = 7 + g * 0.6, hy = cy + Math.sqrt(r * r - hx * hx)
  const bx = 10 + g, by = 388 + g
  const f = (n: number) => +n.toFixed(2)
  return (
    "M" + cx + " " + f(cy - r) + " A" + f(r) + " " + f(r) + " 0 0 1 " + f(cx + hx) + " " + f(hy) +
    " L" + f(cx + bx) + " " + by + " H" + f(cx - bx) + " L" + f(cx - hx) + " " + f(hy) +
    " A" + f(r) + " " + f(r) + " 0 0 1 " + cx + " " + f(cy - r) + " Z"
  )
}

export function skpEase(t: number) {
  const k = skpClamp01(t)
  return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2
}

/** F1 Quick-Release Steering Wheel / Ignition Key Artwork */
function F1KeyArt({ uid, metal, lightRef }: { uid: string; metal: { stops: string[]; light: string; edge: string }; lightRef: React.Ref<SVGFEPointLightElement> }) {
  const g = uid + "g"
  const sh = uid + "s"
  const f = uid + "f"
  const st = metal.stops
  return (
    <svg viewBox="0 0 140 400" aria-hidden="true" style={{ maxWidth: "none" }}>
      <defs>
        <linearGradient id={g} gradientUnits="userSpaceOnUse" x1="10" y1="10" x2="130" y2="150">
          {st.map((c, i) => (
            <stop key={i} offset={(i / (st.length - 1)).toFixed(3)} stopColor={c} />
          ))}
        </linearGradient>
        <linearGradient id={sh} gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="80" y2="0">
          <stop offset="0" stopColor={st[1]} />
          <stop offset=".3" stopColor={st[3]} />
          <stop offset=".55" stopColor={st[2]} />
          <stop offset="1" stopColor={st[6]} />
        </linearGradient>
        <filter id={f} x="-20%" y="-10%" width="140%" height="120%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="b" />
          <feSpecularLighting in="b" surfaceScale="5.5" specularConstant="1.25" specularExponent="22" lightingColor={metal.light} result="s">
            <fePointLight ref={lightRef} x="40" y="60" z="150" />
          </feSpecularLighting>
          <feComposite in="s" in2="SourceAlpha" operator="in" result="s2" />
          <feDiffuseLighting in="b" surfaceScale="4" diffuseConstant="1.05" lightingColor="#ffffff" result="d">
            <feDistantLight azimuth="235" elevation="48" />
          </feDiffuseLighting>
          <feComposite in="d" in2="SourceAlpha" operator="in" result="d2" />
          <feBlend in="SourceGraphic" in2="d2" mode="multiply" result="m" />
          <feComposite in="m" in2="s2" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
        </filter>
      </defs>
      <g className="skp-key-hit" filter={"url(#" + f + ")"}>
        {/* F1 Steering Wheel butterfly rim & ergonomic hand grips */}
        <path
          d="M30 60 C15 75 18 105 32 118 C46 130 58 126 66 112 L74 112 C82 126 94 130 108 118 C122 105 125 75 110 60 C96 46 82 50 70 56 C58 50 44 46 30 60 Z"
          fill="none"
          stroke={"url(#" + g + ")"}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Central Display Screen with shift lights & #1 Badge */}
        <rect x="50" y="68" width="40" height="26" rx="4" fill="#0b0e14" stroke={"url(#" + g + ")"} strokeWidth="2" />
        <circle cx="56" cy="74" r="2" fill="#ffd100" />
        <circle cx="63" cy="74" r="2" fill="#ffd100" />
        <circle cx="70" cy="74" r="2" fill="#00f0ff" />
        <circle cx="77" cy="74" r="2" fill="#ff4d4d" />
        <circle cx="84" cy="74" r="2" fill="#ff4d4d" />
        <text x="70" y="88" fill="#ffd100" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="Space Mono, monospace">#1</text>
        {/* Quick-Release Collar & Fluted Steering Column Shaft */}
        <rect x="52" y="126" width="36" height="12" rx="4" fill={"url(#" + g + ")"} />
        <rect x="57" y="140" width="26" height="10" rx="3" fill={"url(#" + g + ")"} />
        <rect x="62" y="152" width="16" height="236" rx="6" fill={"url(#" + sh + ")"} />
        {/* Titanium Quick-release spline teeth & CAN-bus pins */}
        <rect x="56" y="240" width="28" height="8" rx="3" fill={"url(#" + g + ")"} />
        <rect x="58" y="294" width="24" height="6" rx="2" fill={"url(#" + g + ")"} />
        <path d="M76 320 H112 Q115 320 115 323 V335 H102 V346 H118 Q120 346 120 349 V364 H105 V372 H112 Q114 372 114 375 V385 Q114 388 110 388 H76 Z" fill={"url(#" + g + ")"} />
      </g>
    </svg>
  )
}

function Typed({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      {Array.from(text).map((c, i) => (
        <span key={i} className="skp-ch" style={{ transitionDelay: delay + i * 32 + "ms" }}>
          {c}
        </span>
      ))}
    </>
  )
}

function Scramble({ text, on }: { text: string; on: boolean }) {
  const chars = Array.from(text)
  const [tick, setTick] = React.useState(-1)
  React.useEffect(() => {
    if (!on) { setTick(-1); return }
    let k = 0
    setTick(0)
    const id = window.setInterval(() => {
      k += 1
      setTick(k)
      if (k > chars.length + 8) window.clearInterval(id)
    }, 55)
    return () => window.clearInterval(id)
  }, [on, text, chars.length])
  const pool = "0123456789#*F1"
  return (
    <>
      {chars.map((c, i) => {
        const locked = tick - 8 >= i
        const shown = locked || tick < 0 ? c : pool[(i * 7 + tick * 13) % pool.length]
        return <span key={i} data-locked={locked || tick < 0}>{shown}</span>
      })}
    </>
  )
}

export default function F1ChampionshipPreloader({
  children,
  loop = false,
  progress,
  durationMs = 5800,
  unlock = "auto",
  greeting = "ORACLE RED BULL RACING // TELEMETRY",
  word = "CHAMPION",
  tags = ["#MV1", "#RB19", "#SimplyLovely", "#Telemetry", "#CR7"],
  name = "Priyanshu Dey",
  aboutLabel = "SYSTEM //",
  about = ["intelligent cyber-physical systems", "engineered with surgical precision", "and championship speed."],
  links = ["github.com/quantum7coder", "linkedin.com/in/priyanshu-dey-2252852bb"],
  signature = "MAX VERSTAPPEN · PRIYANSHU DEY",
  release = "RB19 // P1",
  metal = "gold",
  paper = "#080b12",
  ink = "#f8fafc",
  hud = true,
  fontHref = FONT_HREF,
  height = "100svh",
  onComplete,
  className = "",
}: F1PreloaderProps) {
  const rawUid = React.useId()
  const uid = "f1p" + rawUid.replace(/[^a-zA-Z0-9]/g, "")
  const metalSpec = METALS[metal] || METALS.gold
  const parts = skpSplit(word || "CHAMPION")
  const pixels = React.useMemo(() => skpPixels(skpGlyph(parts.pixel), 3, 40), [parts.pixel])
  const tagList = tags.length ? tags : ["#RB19"]

  const [phase, setPhase] = React.useState(fontHref ? "fonts" : "load")
  const [pct, setPct] = React.useState(0)
  const [run, setRun] = React.useState(0)
  const [tag, setTag] = React.useState(0)
  const [ready, setReady] = React.useState(false)
  const [drag, setDrag] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const gateRef = React.useRef<HTMLDivElement | null>(null)
  const compRef = React.useRef<HTMLDivElement | null>(null)
  const paperRef = React.useRef<SVGSVGElement | null>(null)
  const keyRef = React.useRef<HTMLDivElement | null>(null)
  const keyInRef = React.useRef<HTMLDivElement | null>(null)
  const lightRef = React.useRef<SVGFEPointLightElement | null>(null)
  const ringRef = React.useRef<SVGCircleElement | null>(null)
  const onCompleteRef = React.useRef(onComplete)
  onCompleteRef.current = onComplete
  const progressRef = React.useRef(progress)
  progressRef.current = progress
  const phaseRef = React.useRef(phase)
  phaseRef.current = phase
  const reducedRef = React.useRef(reduced)
  reducedRef.current = reduced

  const sim = React.useRef({
    shown: 0, t0: 0, phaseAt: 0, w: 0, h: 0, s: 1,
    key: { x: 760, y: -260, r: -70, s: 1, vx: 0, vy: 0, vr: 0, vs: 0 },
    grab: null as null | { id: number; ox: number; oy: number; sx: number; sy: number; at: number; moved: boolean; lx: number; ly: number },
    pointer: { x: 0, y: 0, on: false, nx: 0, ny: 0 },
    par: { x: 0, y: 0 },
    light: { x: 40, y: 60 },
    zoom: { z: 1, cx: FOCUS.x, cy: FOCUS.y },
  })

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])

  React.useEffect(() => {
    if (!fontHref) { setPhase((p) => (p === "fonts" ? "load" : p)); return }
    if (!document.querySelector('link[data-skp-fonts="' + fontHref + '"]')) {
      const link = document.createElement("link")
      link.rel = "stylesheet"
      link.href = fontHref
      link.setAttribute("data-skp-fonts", fontHref)
      document.head.appendChild(link)
    }
    let live = true
    const go = () => { if (live) setPhase((p) => (p === "fonts" ? "load" : p)) }
    const timer = setTimeout(go, 1600)
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts
    if (fonts && fonts.load) {
      Promise.all(FONT_PROBES.map((f) => fonts.load(f).catch(() => null))).then(go).catch(go)
    } else go()
    return () => { live = false; clearTimeout(timer) }
  }, [fontHref])

  React.useEffect(() => {
    const el = gateRef.current
    if (!el) return
    const measure = () => {
      const b = el.getBoundingClientRect()
      sim.current.w = b.width
      sim.current.h = b.height
      sim.current.s = skpFit(b.width, b.height)
      setReady(b.width > 0 && b.height > 0)
    }
    measure()
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure)
    if (ro) ro.observe(el)
    return () => { if (ro) ro.disconnect() }
  }, [run])

  React.useEffect(() => {
    sim.current.phaseAt = performance.now()
    if (phase === "load") sim.current.t0 = performance.now()
  }, [phase, run])

  const startUnlock = React.useCallback(() => {
    if (phaseRef.current !== "wait") return
    setPhase(reducedRef.current ? "open" : "insert")
  }, [])

  React.useEffect(() => {
    let t = 0
    const r = reduced
    if (phase === "settle") t = window.setTimeout(() => setPhase(unlock === "key" ? "wait" : r ? "open" : "insert"), SETTLE_MS)
    else if (phase === "insert") t = window.setTimeout(() => setPhase("turn"), INSERT_MS)
    else if (phase === "turn") t = window.setTimeout(() => setPhase("open"), TURN_MS)
    else if (phase === "open")
      t = window.setTimeout(
        () => {
          if (loop) return setPhase("after")
          setPhase("done")
          onCompleteRef.current?.()
        },
        r ? 760 : OPEN_MS,
      )
    else if (phase === "after")
      t = window.setTimeout(() => {
        const k = sim.current
        k.shown = 0
        k.zoom = { z: 1, cx: FOCUS.x, cy: FOCUS.y }
        k.key = { x: 760, y: -260, r: -70, s: 1, vx: 0, vy: 0, vr: 0, vs: 0 }
        setPct(0)
        setTag(0)
        setRun((x) => x + 1)
        setPhase("load")
      }, AFTER_MS)
    return () => window.clearTimeout(t)
  }, [phase, unlock, loop, reduced])

  React.useEffect(() => {
    if (phase === "done" || phase === "after") return
    let raf = 0
    let last = performance.now()
    let shownInt = -1
    const tick = (now: number) => {
      const k = sim.current
      const dt = Math.min(0.034, (now - last) / 1000)
      last = now
      const ph = phaseRef.current
      const red = reducedRef.current
      const el = now - k.phaseAt

      if (ph === "load") {
        const real = progressRef.current
        const target = real === undefined ? skpSimulated((now - k.t0) / Math.max(1500, durationMs)) : Math.max(0, Math.min(100, Number(real) || 0))
        const step = Math.min((target - k.shown) * 0.12, (dt * 1000 * 100) / MIN_LOAD_MS)
        k.shown = Math.max(k.shown, k.shown + step)
        if (target >= 100 && k.shown > 99.6) k.shown = 100
        if (k.shown >= 100) setPhase("settle")
      } else if (ph !== "fonts") k.shown = 100
      const si = Math.floor(k.shown)
      if (si !== shownInt) {
        shownInt = si
        setPct(si)
      }
      if (ringRef.current) ringRef.current.style.strokeDashoffset = (1 - skpClamp01((k.shown - 6) / 90)).toFixed(4)

      const t = now / 1000
      const key = k.key
      let tx = REST.x, ty = REST.y, tr = REST.r, ts = REST.s
      let stiff = 120, damp = 13
      const locked = ph === "insert" || ph === "turn" || ph === "open"
      if (ph === "fonts" || (ph === "load" && k.shown < AT.key)) {
        tx = 760; ty = -260; tr = -70
      } else if (locked) {
        tx = INSERT.x; ty = INSERT.y; tr = INSERT.r; ts = INSERT.s; stiff = 190; damp = 24
      } else if (!red) {
        ty += Math.sin(t * 1.3) * 5
        tr += Math.sin(t * 0.9) * 1.6
        if (ph === "wait") {
          const nudge = Math.max(0, Math.sin(t * 2.6)) * 6
          tx += nudge * 0.6
          ty -= nudge
        }
      }
      if (red) {
        key.x = tx; key.y = ty; key.r = tr; key.s = ts
      } else if (k.grab) {
        const g = k.grab
        const nx = k.pointer.x - g.ox
        const ny = k.pointer.y - g.oy
        const vx = (nx - key.x) / Math.max(dt, 0.001)
        key.vx = vx
        key.vy = (ny - key.y) / Math.max(dt, 0.001)
        key.x += (nx - key.x) * 0.55
        key.y += (ny - key.y) * 0.55
        const want = REST.r + Math.max(-28, Math.min(28, vx * 0.03))
        key.vr += ((want - key.r) * 160 - key.vr * 16) * dt
        key.r += key.vr * dt
      } else {
        key.vx += ((tx - key.x) * stiff - key.vx * damp) * dt
        key.vy += ((ty - key.y) * stiff - key.vy * damp) * dt
        key.vr += ((tr - key.r) * stiff - key.vr * damp) * dt
        key.vs += ((ts - key.s) * stiff - key.vs * damp) * dt
        key.x += key.vx * dt
        key.y += key.vy * dt
        key.r += key.vr * dt
        key.s += key.vs * dt
      }
      const slide = ph === "insert" ? skpEase((el - 640) / 440) * SLIDE : ph === "turn" || ph === "open" ? SLIDE : 0
      const turn = ph === "turn" ? skpEase(el / 600) * 84 : ph === "open" ? 84 : 0
      if (keyRef.current) {
        keyRef.current.style.transform =
          "translate(" + key.x.toFixed(2) + "px," + (key.y + slide).toFixed(2) + "px) rotate(" + key.r.toFixed(2) + "deg) scale(" + key.s.toFixed(4) + ") translate(-70px,-392px)"
        keyRef.current.style.clipPath = slide > 0 ? "inset(-60px -60px " + (8 + slide / key.s).toFixed(2) + "px -60px)" : "none"
        keyRef.current.style.opacity = ph === "fonts" ? "0" : "1"
      }
      if (keyInRef.current) {
        keyInRef.current.style.transform = turn ? "perspective(640px) rotateY(" + turn.toFixed(2) + "deg)" : "none"
        keyInRef.current.style.filter = turn ? "brightness(" + (1 - turn / 220).toFixed(3) + ")" : "none"
      }

      let lx = 70 + Math.sin(t * 0.8) * 120
      let ly = 140 + Math.cos(t * 0.55) * 170
      if (k.pointer.on) {
        const p = skpToKey(k.pointer.x, k.pointer.y, key.x, key.y + slide, key.r, key.s, KEY_TIP.x, KEY_TIP.y)
        lx = p.x; ly = p.y
      }
      k.light.x += (lx - k.light.x) * 0.12
      k.light.y += (ly - k.light.y) * 0.12
      if (lightRef.current) {
        lightRef.current.setAttribute("x", k.light.x.toFixed(1))
        lightRef.current.setAttribute("y", k.light.y.toFixed(1))
      }

      const z0 = skpZoomMax(k.w, k.h, k.s, HOLE.r)
      if (ph === "open" && !red) {
        const p = skpClamp01(el / (OPEN_MS - 120))
        const e = skpEase(p)
        const zt = Math.exp(Math.log(z0) * Math.pow(p, 1.7))
        k.zoom.z = zt
        k.zoom.cx = HOLE.x - ((HOLE.x - FOCUS.x) * (1 - e)) / zt
        k.zoom.cy = HOLE.y - ((HOLE.y - FOCUS.y) * (1 - e)) / zt
      } else {
        k.zoom.z = 1; k.zoom.cx = FOCUS.x; k.zoom.cy = FOCUS.y
      }
      const sz = k.s * k.zoom.z
      if (compRef.current && k.w) {
        compRef.current.style.transform =
          "translate(" + (k.w / 2).toFixed(2) + "px," + (k.h / 2).toFixed(2) + "px) scale(" + sz.toFixed(5) + ") translate(" + (-k.zoom.cx).toFixed(3) + "px," + (-k.zoom.cy).toFixed(3) + "px)"
        k.par.x += ((red ? 0 : k.pointer.nx) - k.par.x) * 0.08
        k.par.y += ((red ? 0 : k.pointer.ny) - k.par.y) * 0.08
        compRef.current.style.setProperty("--skp-px", k.par.x.toFixed(4))
        compRef.current.style.setProperty("--skp-py", k.par.y.toFixed(4))
      }
      if (paperRef.current && k.w) {
        const vw = k.w / sz
        const vh = k.h / sz
        paperRef.current.setAttribute("viewBox", (k.zoom.cx - vw / 2).toFixed(4) + " " + (k.zoom.cy - vh / 2).toFixed(4) + " " + vw.toFixed(4) + " " + vh.toFixed(4))
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [phase, run, durationMs])

  const toBoard = (e: React.PointerEvent) => {
    const g = gateRef.current
    const k = sim.current
    if (!g) return { x: 0, y: 0 }
    const b = g.getBoundingClientRect()
    const sz = k.s * k.zoom.z
    return { x: k.zoom.cx + (e.clientX - b.left - b.width / 2) / sz, y: k.zoom.cy + (e.clientY - b.top - b.height / 2) / sz }
  }
  const onMove = (e: React.PointerEvent) => {
    const k = sim.current
    const p = toBoard(e)
    k.pointer.x = p.x; k.pointer.y = p.y
    k.pointer.on = e.pointerType === "mouse" || !!k.grab
    if (k.w) {
      const b = gateRef.current!.getBoundingClientRect()
      k.pointer.nx = ((e.clientX - b.left) / b.width) * 2 - 1
      k.pointer.ny = ((e.clientY - b.top) / b.height) * 2 - 1
    }
    if (k.grab && Math.hypot(e.clientX - k.grab.sx, e.clientY - k.grab.sy) > 6) k.grab.moved = true
  }
  const onLeave = () => {
    const k = sim.current
    if (k.grab) return
    k.pointer.on = false
    k.pointer.nx = 0
    k.pointer.ny = 0
  }
  const canGrab = (ph: string) => ph === "load" || ph === "settle" || ph === "wait"
  const onKeyDown = (e: React.PointerEvent) => {
    const k = sim.current
    if (reduced || !canGrab(phaseRef.current) || k.shown < AT.key) return
    e.preventDefault()
    e.stopPropagation()
    const p = toBoard(e)
    k.pointer.x = p.x; k.pointer.y = p.y; k.pointer.on = true
    k.grab = { id: e.pointerId, ox: p.x - k.key.x, oy: p.y - k.key.y, sx: e.clientX, sy: e.clientY, at: performance.now(), moved: false, lx: p.x, ly: p.y }
    try { gateRef.current?.setPointerCapture(e.pointerId) } catch {}
    setDrag(true)
  }
  const onUp = (e: React.PointerEvent) => {
    const k = sim.current
    const g = k.grab
    if (!g || g.id !== e.pointerId) return
    k.grab = null
    setDrag(false)
    if (e.pointerType !== "mouse") k.pointer.on = false
    const ph = phaseRef.current
    if (ph === "wait") {
      const near = Math.hypot(k.key.x - HOLE.x, k.key.y - HOLE.y) < 120
      if (!g.moved || near) return startUnlock()
    }
    if (!g.moved) k.key.vr += 420 * (Math.random() > 0.5 ? 1 : -1)
  }

  const done = phase === "done"
  const loading = phase === "fonts" || phase === "load"
  const lock = phase === "insert" || phase === "turn" || phase === "open"
  const on = (at: number) => phase !== "fonts" && pct >= at
  const pixelsOn = phase !== "fonts"
  const verDone = !loading
  const status = phase === "wait" ? "" : loading ? `TELEMETRY WARMUP — ${skpPad(pct)}%` : lock ? "ENGAGING RACING HUB" : "GREEN LIGHT — P1"

  return (
    <div
      ref={rootRef}
      className={"skp-root " + className}
      style={{
        height,
        ["--skp-ink" as string]: ink,
        ["--skp-paper" as string]: paper,
        ["--skp-glint" as string]: metalSpec.stops[2],
        ["--skp-grotesk" as string]: '"Space Grotesk", sans-serif',
        ["--skp-script-face" as string]: '"Space Grotesk", sans-serif',
        ["--skp-hand" as string]: '"Space Mono", monospace',
        ["--skp-mono" as string]: '"Space Mono", monospace',
      } as React.CSSProperties}
    >
      {/* Retains all exact physics animations while styled in sleek F1 carbon theme */}
      {loop ? null : children}
      {done || phase === "after" ? null : (
        <div
          key={"run" + run}
          ref={gateRef}
          className="skp-gate"
          data-phase={phase}
          data-lock={lock}
          data-drag={drag}
          data-reduced={reduced}
          role="progressbar"
          aria-label={"F1 Telemetry Launch: " + name}
          tabIndex={phase === "wait" ? 0 : -1}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <svg ref={paperRef} className="skp-paper" viewBox="0 0 1200 680" preserveAspectRatio="none" aria-hidden="true">
            <path fill={paper} fillRule="evenodd" d={"M-30000 -30000 H30000 V30000 H-30000 Z " + skpHole(0)} />
            <path className="skp-cap" fill={paper} d={skpHole(1.2)} />
            <path className="skp-plug" d={skpHole(0)} />
          </svg>

          <div ref={compRef} className="skp-comp" data-ready={ready && phase !== "fonts"} aria-hidden="true">
            <div className="skp-shake">
              <div className="skp-abs skp-greet skp-par skp-dim" data-on={on(AT.greet)} style={{ "--d": 6 } as React.CSSProperties}>
                <Typed text={greeting} />
              </div>

              <div className="skp-abs skp-ver skp-par skp-dim" data-done={verDone} style={{ "--d": 10 } as React.CSSProperties}>
                <div className="skp-ver-num">
                  <span key={skpVersion(pct, release)} style={{ color: "#ffd100" }}>{phase === "fonts" ? "" : skpVersion(verDone ? 100 : pct, release)}</span>
                </div>
              </div>

              <div className="skp-abs skp-pixel skp-par skp-dim" style={{ "--d": 14 } as React.CSSProperties}>
                {pixels.map((p, i) => (
                  <span
                    key={i}
                    className="skp-px"
                    data-on={pixelsOn && pct >= p.at}
                    style={{ left: p.col * 30 + "px", top: p.row * 30 + "px", backgroundColor: p.row % 2 === 0 ? "#ffd100" : "#ff4d4d" }}
                  />
                ))}
              </div>

              {/* F1 Tachometer & Telemetry Dial */}
              <div className="skp-abs skp-dial skp-par" data-on={on(AT.mono)} style={{ "--d": 9 } as React.CSSProperties}>
                <svg viewBox="0 0 240 240" aria-hidden="true">
                  <g className="skp-dial-rot">
                    <circle className="skp-ring-ghost" cx="120" cy="120" r="76" stroke="#ffd100" />
                    <circle ref={ringRef} className="skp-ring" cx="120" cy="120" r="76" pathLength={1} stroke="#ff4d4d" strokeWidth="3.5" strokeDasharray="1" strokeDashoffset="1" transform="rotate(-90 120 120)" />
                    <g className="skp-ticks">
                      {Array.from({ length: 24 }, (_, i) => {
                        const a = (i / 24) * Math.PI * 2
                        const r1 = i % 6 === 0 ? 84 : 87
                        return (
                          <line
                            key={i}
                            x1={(120 + Math.cos(a) * r1).toFixed(2)}
                            y1={(120 + Math.sin(a) * r1).toFixed(2)}
                            x2={(120 + Math.cos(a) * 92).toFixed(2)}
                            y2={(120 + Math.sin(a) * 92).toFixed(2)}
                            stroke={i < 12 ? "#ffd100" : "#ff4d4d"}
                          />
                        )
                      })}
                    </g>
                  </g>
                  <text className="skp-mono" x="120" y="147" textAnchor="middle" fill="#ffffff" fontWeight="bold">
                    {parts.mono}
                  </text>
                </svg>
              </div>

              <div
                className="skp-abs skp-tag skp-par skp-dim"
                data-on={on(AT.tag)}
                style={{ "--d": 22 } as React.CSSProperties}
                onClick={() => setTag((x) => (x + 1) % tagList.length)}
              >
                <div className="skp-pill" style={{ borderColor: "#ffd100", background: "rgba(22, 16, 22, 0.9)" }}>
                  <span key={tag} style={{ color: "#ffd100" }}>{tagList[tag % tagList.length]}</span>
                </div>
              </div>

              <div className="skp-abs skp-about skp-par skp-dim" data-on={on(AT.about)} style={{ "--d": 8 } as React.CSSProperties}>
                {about.map((line, i) => (
                  <div key={i}>
                    {i === 0 && aboutLabel ? <i style={{ color: "#ff4d4d" }}><Typed text={aboutLabel + " "} /></i> : null}
                    <Typed text={line} delay={i * 120} />
                  </div>
                ))}
              </div>

              <div className="skp-abs skp-sig skp-par skp-dim" data-on={on(AT.sig)} style={{ "--d": 5 } as React.CSSProperties}>
                <Scramble text={signature} on={on(AT.sig)} />
              </div>

              {/* F1 Quick-Release Wheel/Key Layer */}
              <div className="skp-keylayer" data-lift={drag}>
                <div ref={keyRef} className="skp-key" style={{ opacity: 0 }}>
                  <div ref={keyInRef} className="skp-key-in" onPointerDown={onKeyDown}>
                    <F1KeyArt uid={uid} metal={metalSpec} lightRef={lightRef} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {hud ? (
            <div className="skp-hud" aria-hidden="true">
              <span style={{ color: "#ffd100" }}>{status}</span>
              <span className="skp-hud-hint" data-off={!loading || pct < AT.key + 4 || reduced} style={{ color: "#00f0ff" }}>
                SLOT STEERING WHEEL ↗
              </span>
              <span className="skp-hud-links">{links.join("  ·  ")}</span>
            </div>
          ) : null}

          {phase === "wait" ? (
            <button type="button" className="skp-turn" onClick={startUnlock} style={{ borderColor: "#ffd100", color: "#ffd100", background: "#0b0e14" }}>
              ENGAGE RACING COLUMN — RELEASE BRAKE
            </button>
          ) : null}
        </div>
      )}
    </div>
  )
}
