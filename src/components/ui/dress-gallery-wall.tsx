"use client"

import * as React from "react"
import { DressGalleryItem } from "../../data/kavraData"

export interface DressGalleryWallProps {
  items: DressGalleryItem[]
  interval?: number
  speed?: number
  background?: string
  glow?: string
  haze?: string
  glass?: string
  text?: string
  paused?: boolean
  onSelect?: (index: number, item: DressGalleryItem, rect?: DOMRect) => void
  className?: string
  style?: React.CSSProperties
}

// ---------- measured geometry (stage px, 864 px tall stage) ----------
const STAGE_H = 864
const CW = 379 // card width
const CH = 472 // taller portrait ratio tailored for couture dress photography
const RAD = 0 // crisp borderless architectural frame
const COLP = 442 // column pitch
const ROWP = 540 // row pitch
const ODD = -ROWP / 2 // vertical offset of odd columns

// ---------- measured hand-off motion (reference frames at 30 fps, displacement in stage px) ----------
const A_T = [0, 0.1, 0.2, 0.2, 0.3, 0.5, 0.8, 1, 1.2, 1.5, 1.8, 2, 2.3, 2.7, 3.1, 3.5, 3.9, 4.4, 4.9, 5.4, 5.9, 6.6, 7.3, 8.1, 8.9, 9.9, 10.9, 11.9, 12.8, 13.9, 15, 16.4, 17.7, 19.4, 21, 22.4, 23.8, 24.6, 25.5, 25.8, 26]
const F_T = [0, -3.8, -8.7, -16.1, -27, -41, -59, -80.6, -106.2, -134.4, -163.8, -193.8, -223, -251.8, -278.2, -302.3, -324, -343.9, -362.5, -379.5, -395, -409.4, -422.5, -434.3, -444.4, -453.2, -460.8, -467.5, -473.2, -478, -482, -485.2, -487.8, -489.7, -490.8, -491.3]
const S_T = [0, -0.3, -0.5, -0.8, -1, -1.4, -1.8, -2.3, -2.8, -3.4, -3.9, -4.6, -5.2, -5.9, -6.6, -7.4, -8.1, -8.9, -9.7, -10.5, -11.3, -12.1, -12.9, -13.7, -14.5, -15.3, -16.1, -16.8, -17.5, -18.3, -19.1, -19.8, -20.5, -21.3, -22, -22.6, -23.3, -24, -24.6, -25.3, -25.9, -26.5, -27.1, -27.7, -28.3, -28.8, -29.4, -29.9, -30.5, -30.9, -31.5, -31.9, -32.4, -32.8, -33.3, -33.6, -34, -34.4, -34.7, -35.1, -35.4, -35.7, -36.1, -36.4, -36.7, -37, -37.3, -37.6, -37.9, -38.1, -38.4, -38.7, -39, -39.2, -39.5, -39.7, -40, -40.2, -40.4, -40.7, -40.9, -41.1, -41.3, -41.5, -41.8, -42, -42.2, -42.4, -42.5, -42.7, -42.9, -43.1, -43.3, -43.5, -43.6, -43.8, -44, -44.1, -44.3, -44.4, -44.6, -44.8, -44.9, -45, -45.2, -45.3, -45.5, -45.6, -45.7, -45.9, -46, -46.1, -46.2, -46.4, -46.5, -46.6, -46.7, -46.8, -46.9, -47, -47.1, -47.2, -47.3, -47.4, -47.5, -47.6, -47.7, -47.8, -47.9, -48, -48.1, -48.1, -48.2, -48.3, -48.4, -48.5, -48.5, -48.6, -48.7, -48.8, -48.8, -48.9, -49, -49, -49.1, -49.2, -49.2, -49.3, -49.3, -49.4, -49.4, -49.5, -49.5, -49.6, -49.7, -49.7, -49.8, -49.8, -49.8, -49.9, -49.9, -50, -50, -50.1, -50.1, -50.1, -50.2, -50.2, -50.3, -50.3, -50.3, -50.4, -50.4, -50.4, -50.5, -50.5, -50.5, -50.5, -50.6, -50.6, -50.6, -50.6, -50.7, -50.7]
const F_START = 25
const S_START = 60
const TOTAL = -540
const T_END = S_START + S_T.length - 1
const LAG = 12.8
const BLUR_K = 0.16
const CY = 1

function lookup(tab: number[], x: number) {
  if (x <= 0) return tab[0]
  const n = tab.length - 1
  if (x >= n) return tab[n]
  const i = Math.floor(x)
  const f = x - i
  return tab[i] + (tab[i + 1] - tab[i]) * f
}

function prog(t: number, d: number) {
  if (t <= 0) return 0
  if (t >= T_END && t - F_START - d >= F_T.length) return 1
  return (lookup(A_T, t) + lookup(F_T, t - F_START - d) + lookup(S_T, t - S_START)) / TOTAL
}

const ss = (a: number, b: number, v: number) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const rimL = (y: number) => 0.08 + 0.92 * ss(-40, 25, y)
const rimR = (y: number) => 0.1 + 0.85 * ss(-5, 30, y) * (1 - ss(115, 150, y))
const rimT = (x: number, y: number) => {
  const d = x - 140
  const bump = Math.exp(-((d / (d < 0 ? 45 : 18)) ** 2) / 2)
  return 0.13 + 0.8 * bump * ss(-60, -160, y) + 0.12 * ss(150, 300, y)
}
const rimB = (x: number, y: number) => 0.07 + 0.16 * ss(40, -170, x) * ss(80, 180, y)
const H_OFF = [0, 0.03, 0.08, 0.16, 0.26, 0.36, 0.46, 0.56, 0.64, 0.72, 0.8, 0.88, 0.94, 0.97, 1]
const V_OFF = [0, 0.1, 0.2, 0.3, 0.38, 0.46, 0.54, 0.62, 0.7, 0.78, 0.86, 0.93, 1]

type Move = { t0: number; dx: number; dy: number; bx: number; by: number }
type Cell = { c: number; r: number; key: string }

const isOdd = (c: number) => Math.abs(c) % 2 === 1
const cellX = (c: number) => c * COLP
const cellY = (c: number, r: number) => r * ROWP + (isOdd(c) ? ODD : 0)
const mod = (a: number, n: number) => ((a % n) + n) % n

let uidSeed = 0

function pickItem(n: number, c: number, r: number) {
  if (!n) return -1
  const g = Math.ceil(n / 3)
  const centre = [0, g]
  const right = n > g ? [g, Math.min(n, 2 * g)] : centre
  const left = n > 2 * g ? [2 * g, n] : right
  const [a, b] = !isOdd(c) ? centre : c > 0 ? right : left
  return a + mod(r + (isOdd(c) ? 0 : Math.trunc(c / 2)), b - a)
}

function useReducedMotion() {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setReduced(mq.matches)
    on()
    mq.addEventListener?.("change", on)
    return () => mq.removeEventListener?.("change", on)
  }, [])
  return reduced
}

export function DressGalleryWall({
  items,
  interval = 6,
  speed = 1.05,
  background = "#EFEEE9",
  glow = "#E6DCC8",
  haze = "#F1ECE6",
  text = "#EFEEE9",
  paused = false,
  onSelect,
  className,
  style,
}: DressGalleryWallProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [size, setSize] = React.useState({ w: 1200, h: 864 })
  const [cells, setCells] = React.useState<Cell[]>([])
  const [uid] = React.useState(() => "dgw" + (++uidSeed).toString(36))

  type CardEls = {
    root: HTMLDivElement
    inner: HTMLDivElement
    blur: SVGFEGaussianBlurElement | null
    rim: SVGStopElement[][]
    last: string
  }
  const els = React.useRef(new Map<string, CardEls>())
  const st = React.useRef({
    clock: 0.72,
    last: -1,
    moves: [] as Move[],
    base: { x: 0, y: 0 },
    target: { x: 0, y: 0 },
    focus: { c: 0, r: 0 },
    nextAuto: interval > 0 ? 0 : Infinity,
    hover: "",
    hoverAmt: new Map<string, number>(),
    cellKey: "",
    hasStarted: false,
  })
  const props = React.useRef({ interval, speed, reduced, paused, onSelect, items })
  props.current = { interval, speed, reduced, paused, onSelect, items }

  const s = size.h / STAGE_H
  const wr = size.w / s

  const itemIndex = React.useCallback(
    (c: number, r: number) => pickItem(items.length, c, r),
    [items.length]
  )

  React.useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect()
      if (r.width > 0 && r.height > 0) setSize({ w: r.width, h: r.height })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  React.useEffect(() => {
    const S = st.current
    if (interval <= 0) {
      S.nextAuto = Infinity
      return
    }
    if (!S.hasStarted && S.moves.length === 0) {
      S.nextAuto = 0
      return
    }
    S.nextAuto = (S.moves.length ? S.moves[S.moves.length - 1].t0 : S.clock) + interval
    if (S.nextAuto < S.clock) S.nextAuto = S.clock + interval
  }, [interval])

  const neededCells = React.useCallback((): Cell[] => {
    const S = st.current
    const halfW = wr / 2 + CW
    const halfH = STAGE_H / 2 + CH
    const offs = [S.base, S.target, ...S.moves.map((m) => ({ x: m.bx, y: m.by }))]
    const xs = offs.map((o) => o.x)
    const ys = offs.map((o) => o.y)
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys)
    const out: Cell[] = []
    const c0 = Math.floor((-halfW - maxX) / COLP), c1 = Math.ceil((halfW - minX) / COLP)
    for (let c = c0; c <= c1; c++) {
      const x = cellX(c)
      if (x + maxX < -halfW || x + minX > halfW) continue
      const oy = isOdd(c) ? ODD : 0
      const r0 = Math.floor((-halfH - maxY - oy) / ROWP) - 1
      const r1 = Math.ceil((halfH - minY - oy) / ROWP) + 1
      for (let r = r0; r <= r1; r++) out.push({ c, r, key: c + ":" + r })
    }
    return out
  }, [wr])

  const select = React.useCallback((c: number, r: number, el?: HTMLElement | null) => {
    const S = st.current
    const P = props.current
    const rect = el?.getBoundingClientRect()
    const dx = -(cellX(c) + S.target.x)
    const dy = -(cellY(c, r) + S.target.y)
    S.focus = { c, r }
    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
      const t0 = P.reduced ? S.clock - 1e5 : S.clock
      S.moves.push({ t0, dx, dy, bx: S.target.x, by: S.target.y })
      S.target = { x: S.target.x + dx, y: S.target.y + dy }
    }
    if (P.interval > 0) S.nextAuto = S.clock + P.interval
    if (P.reduced) requestAnimationFrame(() => frameRef.current())
    const i = pickItem(P.items.length, c, r)
    if (i >= 0 && P.onSelect) P.onSelect(i, P.items[i], rect)
  }, [])

  const frame = React.useCallback((allowAuto = true) => {
    const S = st.current
    const P = props.current
    if (allowAuto && !P.reduced && !P.paused) {
      let guard = 0
      while (S.clock >= S.nextAuto && guard++ < 50) {
        const t0 = S.nextAuto
        S.hasStarted = true
        S.focus = { c: S.focus.c, r: S.focus.r + 1 }
        const dy = -(cellY(S.focus.c, S.focus.r) + S.target.y)
        const dx = -(cellX(S.focus.c) + S.target.x)
        S.moves.push({ t0, dx, dy, bx: S.target.x, by: S.target.y })
        S.target = { x: S.target.x + dx, y: S.target.y + dy }
        S.nextAuto += P.interval > 0 ? P.interval : Infinity
      }
    } else if (P.paused && P.interval > 0) {
      S.nextAuto = S.clock + 0.65
    }
    const fps = 30 * Math.max(0.05, P.speed)
    while (S.moves.length) {
      const m = S.moves[0]
      const tf = (S.clock - m.t0) * fps
      if (tf > T_END + 80 || P.reduced) {
        S.base = { x: S.base.x + m.dx, y: S.base.y + m.dy }
        S.moves.shift()
      } else break
    }
    const need = neededCells()
    const key = need.map((n) => n.key).join("|")
    if (key !== S.cellKey) {
      S.cellKey = key
      setCells(need)
    }
    const pos = (c: number, r: number, clock: number) => {
      let x = cellX(c) + S.base.x
      let y = cellY(c, r) + S.base.y
      for (const m of S.moves) {
        const len = Math.hypot(m.dx, m.dy) || 1
        const px = cellX(c) + m.bx, py = cellY(c, r) + m.by
        const ahead = -(px * m.dx + py * m.dy) / len
        const d = Math.max(-24, Math.min(80, (LAG * ahead) / ROWP))
        const g = prog((clock - m.t0) * fps, d)
        x += m.dx * g
        y += m.dy * g
      }
      return [x, y]
    }
    const dt = 0.5 / fps
    for (const cell of need) {
      const e = els.current.get(cell.key)
      if (!e) continue
      const [x, y] = pos(cell.c, cell.r, S.clock)
      const [x0, y0] = pos(cell.c, cell.r, S.clock - dt)
      const vx = Math.abs(x - x0) * 2, vy = Math.abs(y - y0) * 2
      const h0 = S.hoverAmt.get(cell.key) || 0
      const h = h0 + ((S.hover === cell.key ? 1 : 0) - h0) * 0.18
      if (Math.abs(h) > 0.001) S.hoverAmt.set(cell.key, h)
      else S.hoverAmt.delete(cell.key)
      const sharp = 1 - 0.85 * h
      const bx = vx * BLUR_K * Math.pow(vx / 15, 0.35) * sharp
      const by = vy * BLUR_K * Math.pow(vy / 15, 0.35) * sharp
      const lift = h * 6
      e.root.style.transform = `translate(${(wr / 2 + x - CW / 2).toFixed(2)}px, ${(STAGE_H / 2 + CY + y - CH / 2 - lift).toFixed(2)}px) scale(${(1 + h * 0.022).toFixed(4)})`
      e.root.style.zIndex = h > 0.01 ? "2" : "1"
      e.root.style.setProperty("--aw-hover", h.toFixed(3))
      if (e.blur && (bx > 0.05 || by > 0.05)) {
        e.blur.setAttribute("stdDeviation", `${bx.toFixed(2)} ${by.toFixed(2)}`)
        e.inner.style.filter = `url(#${uid}-${cell.key.replace(":", "_").replace(/-/g, "m")})`
      } else e.inner.style.filter = "none"

      const sig = x.toFixed(1) + "," + y.toFixed(1) + "," + h.toFixed(2) + "," + wr.toFixed(1)
      if (sig !== e.last) {
        e.last = sig
        const X0 = x - CW / 2, Y0 = y + CY - CH / 2 - lift
        const hb = 0.28 * h
        const set = (arr: SVGStopElement[], vals: number[]) => {
          for (let i = 0; i < arr.length; i++) arr[i].setAttribute("stop-opacity", Math.min(1, vals[i] + hb).toFixed(3))
        }
        set(e.rim[0], H_OFF.map((o, i) => {
          const v = rimT(X0 + o * CW, Y0)
          return i <= 1 ? v + 0.05 * ss(-60, -160, Y0) : v
        }))
        set(e.rim[1], H_OFF.map((o, i) => {
          const v = rimB(X0 + o * CW, Y0 + CH)
          if (i <= 1) return Math.max(v, rimL(Y0 + CH - 8) * (i ? 0.55 : 0.85))
          if (i >= H_OFF.length - 2) return Math.max(v, rimR(Y0 + CH - 8) * 0.5)
          return v
        }))
        set(e.rim[2], V_OFF.map((o) => rimL(Y0 + RAD + o * (CH - 2 * RAD))))
        set(e.rim[3], V_OFF.map((o) => rimR(Y0 + RAD + o * (CH - 2 * RAD))))
      }
    }
  }, [neededCells, wr, uid])

  const frameRef = React.useRef(frame)
  frameRef.current = frame

  React.useEffect(() => {
    const S = st.current
    let raf = 0
    let visible = true
    let inView = false
    const loop = (now: number) => {
      if (S.last >= 0) S.clock += Math.max(0, now - S.last) / 1000
      S.last = now
      frame(true)
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (raf || !visible || !inView) return
      if (!props.current.paused && S.moves.length === 0 && S.nextAuto > S.clock - 0.65) {
        S.nextAuto = S.clock - 0.72
      }
      S.last = -1
      frame(true)
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }
    const onVis = () => {
      visible = document.visibilityState !== "hidden"
      if (visible && !props.current.reduced) start()
      else stop()
    }
    document.addEventListener("visibilitychange", onVis)
    let io: IntersectionObserver | null = null
    if (rootRef.current && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (en) => {
          inView = en[0]?.isIntersecting ?? true
          if (inView && !props.current.reduced) start()
          else stop()
        },
        { rootMargin: "320px 0px" }
      )
      io.observe(rootRef.current)
    } else {
      inView = true
      if (!reduced) start()
    }
    frame(false)
    return () => {
      stop()
      io?.disconnect()
      document.removeEventListener("visibilitychange", onVis)
    }
  }, [frame, reduced])

  React.useLayoutEffect(() => {
    frame(false)
  })

  // Subtle sunlit limestone atmospheric backdrop on light canvas
  const hz = (p: number) => `color-mix(in srgb, ${haze} ${p}%, transparent)`
  const gl = (p: number) => `color-mix(in srgb, ${glow} ${p}%, transparent)`
  const bloomX = wr * 0.85
  const backdrop = [
    `radial-gradient(circle 760px at ${bloomX.toFixed(1)}px 90px, ${gl(40)} 0px, ${gl(16)} 320px, ${gl(0)} 760px)`,
    `linear-gradient(200deg, ${hz(60)} 0%, ${hz(25)} 45%, ${hz(0)} 85%)`,
    background,
  ].join(", ")

  const rimColor = `color-mix(in srgb, ${text} 20%, transparent)`

  const card = (cell: Cell) => {
    const ii = itemIndex(cell.c, cell.r)
    const item = ii >= 0 ? items[ii] : undefined
    if (!item) return null
    const fid = `${uid}-${cell.key.replace(":", "_").replace(/-/g, "m")}`

    return (
      <div
        key={cell.key}
        ref={(el) => {
          if (el) {
            const inner = el.firstElementChild as HTMLDivElement
            const blur = el.querySelector("feGaussianBlur") as SVGFEGaussianBlurElement | null
            const rim = ["t", "b", "l", "r"].map(
              (k) => Array.from(el.querySelectorAll(`[data-rim="${k}"] stop`)) as SVGStopElement[]
            )
            els.current.set(cell.key, { root: el, inner, blur, rim, last: "" })
          } else els.current.delete(cell.key)
        }}
        role="button"
        tabIndex={0}
        aria-label={`Select ${item.title}`}
        onPointerEnter={() => (st.current.hover = cell.key)}
        onPointerLeave={() => {
          if (st.current.hover === cell.key) st.current.hover = ""
        }}
        onClick={(e) => select(cell.c, cell.r, e.currentTarget)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            select(cell.c, cell.r, e.currentTarget)
          }
        }}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: CW,
          height: CH,
          willChange: "transform",
          cursor: "pointer",
          outline: "none",
          transformOrigin: "50% 50%",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 0,
            overflow: "hidden",
            backgroundColor: "#E5DFD3",
          }}
        >
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />

          {/* Motion Blur Filter SVG (zero visible border strokes) */}
          <svg
            width={CW}
            height={CH}
            viewBox={`0 0 ${CW} ${CH}`}
            style={{
              position: "absolute",
              inset: 0,
              overflow: "visible",
              pointerEvents: "none",
            }}
            aria-hidden="true"
          >
            <defs>
              <filter id={fid} x="-20%" y="-25%" width="140%" height="150%" colorInterpolationFilters="sRGB">
                <feGaussianBlur stdDeviation="0 0" />
              </filter>
              {(["t", "b"] as const).map((k) => (
                <linearGradient
                  key={k}
                  id={`${fid}-r${k}`}
                  data-rim={k}
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="0"
                  x2={CW}
                  y2="0"
                >
                  {H_OFF.map((o) => (
                    <stop key={o} offset={o} style={{ stopColor: rimColor }} stopOpacity="0" />
                  ))}
                </linearGradient>
              ))}
              {(["l", "r"] as const).map((k) => (
                <linearGradient
                  key={k}
                  id={`${fid}-r${k}`}
                  data-rim={k}
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1={RAD}
                  x2="0"
                  y2={CH - RAD}
                >
                  {V_OFF.map((o) => (
                    <stop key={o} offset={o} style={{ stopColor: rimColor }} stopOpacity="0" />
                  ))}
                </linearGradient>
              ))}
            </defs>
          </svg>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={rootRef}
      className={className}
      style={{
        position: "relative",
        overflow: "hidden",
        width: "100%",
        height: "100%",
        minHeight: 540,
        background,
        isolation: "isolate",
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: wr,
          height: STAGE_H,
          transform: `scale(${s})`,
          transformOrigin: "0 0",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: backdrop }} />
        {cells.map(card)}
      </div>
    </div>
  )
}

export default DressGalleryWall
