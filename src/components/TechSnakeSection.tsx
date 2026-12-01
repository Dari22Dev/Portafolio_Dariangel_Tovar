"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  BOARD_COLS,
  BOARD_ROWS,
  INITIAL_SNAKE,
  PINE_POSITIONS,
  STACK_GROUPS,
  TECHNOLOGIES,
  type GridPoint,
  type StackGroup,
  type TechnologyItem,
} from "@/data/portfolio";

const CELL_SIZE = 100;
const BOARD_W = BOARD_COLS * CELL_SIZE; // 900
const BOARD_H = BOARD_ROWS * CELL_SIZE; // 500
const NUM_SPINE = 40;
const MAIN_BODY_END_IDX = 26; // uniform thickness from neck (0) to ~67% of body
const TAIL_SEGMENTS = NUM_SPINE - 1 - MAIN_BODY_END_IDX; // 13 smooth tapered tail segments
const SPOT_COUNT = 8;
const CORNER_FILLET = 48; // smooth generous corner arc (0.48 cell)
const SNAKE_SPEED = 225; // px per second
const BASE_LENGTH = 315; // px
const MAX_EXTRA_LENGTH = 90;

// Calibrated to match the neck width of cabeza-head.svg with uniform #6D3B3B outline
const BODY_OUTER_W = 45;
const BODY_INNER_W = 37; // 4.0px crisp outline on each side
const TAIL_TIP_OUTER_W = 16;
const TAIL_TIP_INNER_W = 9.5;

interface Vec2 {
  x: number;
  y: number;
}

interface PickupBurst {
  id: number;
  techIndex: number;
  position: GridPoint;
}

const DIRECTIONS: GridPoint[] = [
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
  { x: 0, y: -1 },
];

const PINE_SET = new Set(PINE_POSITIONS.map((p) => `${p.x},${p.y}`));

function keyOf(p: GridPoint): string {
  return `${p.x},${p.y}`;
}

function inBounds(p: GridPoint): boolean {
  return p.x >= 0 && p.x < BOARD_COLS && p.y >= 0 && p.y < BOARD_ROWS;
}

function cellCenter(p: GridPoint): Vec2 {
  return {
    x: (p.x + 0.5) * CELL_SIZE,
    y: (p.y + 0.5) * CELL_SIZE,
  };
}

function findBfsPath(
  start: GridPoint,
  goal: GridPoint,
  blocked: Set<string>
): GridPoint[] | null {
  if (start.x === goal.x && start.y === goal.y) return [];
  const startKey = keyOf(start);
  const queue: GridPoint[] = [start];
  const parent = new Map<string, string | null>([[startKey, null]]);
  const nodes = new Map<string, GridPoint>([[startKey, start]]);

  for (let i = 0; i < queue.length; i++) {
    const cur = queue[i];
    for (const d of DIRECTIONS) {
      const next: GridPoint = { x: cur.x + d.x, y: cur.y + d.y };
      const nk = keyOf(next);
      if (!inBounds(next) || PINE_SET.has(nk) || parent.has(nk)) continue;
      if (blocked.has(nk) && !(next.x === goal.x && next.y === goal.y)) continue;

      parent.set(nk, keyOf(cur));
      nodes.set(nk, next);

      if (next.x === goal.x && next.y === goal.y) {
        const path: GridPoint[] = [];
        let trace: string | null = nk;
        while (trace && trace !== startKey) {
          const node = nodes.get(trace);
          if (!node) return null;
          path.push(node);
          trace = parent.get(trace) ?? null;
        }
        return path.reverse();
      }
      queue.push(next);
    }
  }
  return null;
}

function chooseNextPath(
  headCell: GridPoint,
  prevCell: GridPoint,
  remainingIndices: number[],
  preferredIndex: number | null
): { techIndex: number; path: GridPoint[] } | null {
  if (remainingIndices.length === 0) return null;

  const softBlocked = new Set<string>([keyOf(prevCell)]);

  const tryTarget = (idx: number, useSoftBlock: boolean) => {
    const target = TECHNOLOGIES[idx].position;
    const p = findBfsPath(headCell, target, useSoftBlock ? softBlocked : new Set());
    return p && p.length > 0 ? { techIndex: idx, path: p } : null;
  };

  if (preferredIndex !== null && remainingIndices.includes(preferredIndex)) {
    const direct = tryTarget(preferredIndex, true) ?? tryTarget(preferredIndex, false);
    if (direct) return direct;
  }

  let best: { techIndex: number; path: GridPoint[] } | null = null;
  for (const idx of remainingIndices) {
    const candidate = tryTarget(idx, true);
    if (candidate && (!best || candidate.path.length < best.path.length)) {
      best = candidate;
    }
  }
  if (best) return best;

  for (const idx of remainingIndices) {
    const candidate = tryTarget(idx, false);
    if (candidate && (!best || candidate.path.length < best.path.length)) {
      best = candidate;
    }
  }
  return best;
}

function buildFilletedPoints(
  fromPos: Vec2,
  cells: GridPoint[]
): { pts: Vec2[]; cellAtEnd: GridPoint } {
  const centers = [fromPos, ...cells.map(cellCenter)];
  const dense: Vec2[] = [centers[0]];

  const pushSegment = (a: Vec2, b: Vec2, step = 5) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy);
    const n = Math.max(1, Math.ceil(dist / step));
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      dense.push({ x: a.x + dx * t, y: a.y + dy * t });
    }
  };

  const pushQuad = (p0: Vec2, ctrl: Vec2, p2: Vec2, steps = 18) => {
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const mt = 1 - t;
      dense.push({
        x: mt * mt * p0.x + 2 * mt * t * ctrl.x + t * t * p2.x,
        y: mt * mt * p0.y + 2 * mt * t * ctrl.y + t * t * p2.y,
      });
    }
  };

  let cursor = centers[0];
  for (let i = 1; i < centers.length - 1; i++) {
    const prev = centers[i - 1];
    const curr = centers[i];
    const next = centers[i + 1];

    const v1x = curr.x - prev.x;
    const v1y = curr.y - prev.y;
    const l1 = Math.hypot(v1x, v1y) || 1;
    const v2x = next.x - curr.x;
    const v2y = next.y - curr.y;
    const l2 = Math.hypot(v2x, v2y) || 1;

    const dot = (v1x / l1) * (v2x / l2) + (v1y / l1) * (v2y / l2);
    if (dot > 0.96) {
      pushSegment(cursor, curr);
      cursor = curr;
    } else {
      const r = Math.min(CORNER_FILLET, l1 * 0.48, l2 * 0.48);
      const entry: Vec2 = {
        x: curr.x - (v1x / l1) * r,
        y: curr.y - (v1y / l1) * r,
      };
      const exit: Vec2 = {
        x: curr.x + (v2x / l2) * r,
        y: curr.y + (v2y / l2) * r,
      };
      pushSegment(cursor, entry);
      pushQuad(entry, curr, exit);
      cursor = exit;
    }
  }

  pushSegment(cursor, centers[centers.length - 1]);
  return { pts: dense, cellAtEnd: cells[cells.length - 1] };
}

function sampleTrail(trail: Vec2[], count: number, targetLen: number): Vec2[] {
  if (trail.length === 0) return [];
  const out: Vec2[] = [trail[0]];
  const step = targetLen / (count - 1);

  let segIdx = 0;
  let segOffset = 0;

  for (let i = 1; i < count; i++) {
    let needed = step;
    while (needed > 0 && segIdx < trail.length - 1) {
      const a = trail[segIdx];
      const b = trail[segIdx + 1];
      const segLen = Math.hypot(b.x - a.x, b.y - a.y);
      const avail = segLen - segOffset;
      if (avail >= needed && segLen > 0.0001) {
        segOffset += needed;
        const frac = segOffset / segLen;
        out.push({
          x: a.x + (b.x - a.x) * frac,
          y: a.y + (b.y - a.y) * frac,
        });
        needed = 0;
      } else {
        needed -= avail;
        segIdx++;
        segOffset = 0;
      }
    }
    if (needed > 0) {
      out.push(trail[trail.length - 1]);
    }
  }
  return out;
}

/**
 * Multi-pass Laplacian relaxation on interior spine points so tight turns
 * become lush, organic S-curves with zero angular elbows.
 */
function relaxSpine(pts: Vec2[], passes = 5): Vec2[] {
  let cur = pts.map((p) => ({ ...p }));
  for (let pass = 0; pass < passes; pass++) {
    const next = cur.map((p) => ({ ...p }));
    for (let i = 1; i < cur.length - 1; i++) {
      // Keep neck (i=1) slightly more anchored so head stays locked to path
      const weight = i === 1 ? 0.25 : 0.45;
      const avgX = (cur[i - 1].x + cur[i + 1].x) * 0.5;
      const avgY = (cur[i - 1].y + cur[i + 1].y) * 0.5;
      next[i].x = cur[i].x + (avgX - cur[i].x) * weight;
      next[i].y = cur[i].y + (avgY - cur[i].y) * weight;
    }
    cur = next;
  }
  return cur;
}

/**
 * Converts a spine polyline into a C1-smooth Catmull-Rom Cubic Bézier path.
 */
function pointsToCatmullRomPath(pts: Vec2[]): string {
  if (pts.length < 2) return "";
  if (pts.length === 2) {
    return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)} L ${pts[1].x.toFixed(1)} ${pts[1].y.toFixed(1)}`;
  }

  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

function buildInitialTrail(): Vec2[] {
  const anchors = INITIAL_SNAKE.map(cellCenter);
  const dense: Vec2[] = [anchors[0]];
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i];
    const b = anchors[i + 1];
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    const steps = Math.max(2, Math.ceil(dist / 4));
    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      dense.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    }
  }
  return dense;
}

function lerpAngle(current: number, target: number, alpha: number): number {
  let diff = target - current;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * alpha;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function TechIcon({ tech }: { tech: TechnologyItem }) {
  if (tech.customSvg === "java") {
    return (
      <Image
        src="/images/snake-assets/java.svg"
        alt=""
        width={24}
        height={24}
        className="w-[62%] h-[62%] object-contain"
        draggable={false}
      />
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[62%] h-[62%] block"
      style={{ color: tech.color }}
      aria-hidden="true"
    >
      <path d={tech.path} fill="currentColor" />
    </svg>
  );
}

export function TechSnakeSection() {
  const [collected, setCollected] = useState<number[]>([]);
  const [remaining, setRemaining] = useState<number[]>(() =>
    TECHNOLOGIES.map((_, idx) => idx)
  );
  const [pickupBurst, setPickupBurst] = useState<PickupBurst | null>(null);
  const [activeTechIndex, setActiveTechIndex] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  // Layered smooth stroke refs (zero React re-renders per frame)
  const shadowMainRef = useRef<SVGPathElement | null>(null);
  const shadowTailRefs = useRef<(SVGPathElement | null)[]>([]);

  const outlineMainRef = useRef<SVGPathElement | null>(null);
  const outlineTailRefs = useRef<(SVGPathElement | null)[]>([]);

  const fillMainRef = useRef<SVGPathElement | null>(null);
  const fillTailRefs = useRef<(SVGPathElement | null)[]>([]);

  const maskMainRef = useRef<SVGPathElement | null>(null);
  const maskTailRefs = useRef<(SVGPathElement | null)[]>([]);

  const bellyPathRef = useRef<SVGPathElement | null>(null);
  const highlightPathRef = useRef<SVGPathElement | null>(null);
  const spotRefs = useRef<(SVGEllipseElement | null)[]>([]);

  const headGroupRef = useRef<SVGGElement | null>(null);
  const headFlipRef = useRef<SVGGElement | null>(null);
  const headBiteRef = useRef<SVGGElement | null>(null);
  const tailGroupRef = useRef<SVGGElement | null>(null);

  const engineRef = useRef({
    trail: buildInitialTrail(),
    headCell: { ...INITIAL_SNAKE[0] },
    prevCell: { ...INITIAL_SNAKE[1] },
    remaining: TECHNOLOGIES.map((_, idx) => idx),
    collectedCount: 0,
    preferredTarget: null as number | null,
    currentTarget: null as number | null,
    pathPoints: [] as Vec2[],
    pathIndex: 0,
    heading: 0,
    flipY: 1,
    slitherPhase: 0,
    biteTimer: 0,
    pauseTimer: 0,
    pickupCounter: 0,
  });

  const handleSelectTech = useCallback((techIndex: number) => {
    const eng = engineRef.current;
    if (!eng.remaining.includes(techIndex)) return;
    eng.preferredTarget = techIndex;
    const targetPlan = chooseNextPath(
      eng.headCell,
      eng.prevCell,
      eng.remaining,
      techIndex
    );
    if (targetPlan) {
      const built = buildFilletedPoints(eng.trail[0], targetPlan.path);
      eng.pathPoints = built.pts;
      eng.pathIndex = 0;
      eng.currentTarget = targetPlan.techIndex;
      setActiveTechIndex(targetPlan.techIndex);
    }
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const eng = engineRef.current;

    const renderSnakeGeometry = () => {
      const targetLen =
        BASE_LENGTH + (eng.collectedCount / TECHNOLOGIES.length) * MAX_EXTRA_LENGTH;
      const sampled = sampleTrail(eng.trail, NUM_SPINE, targetLen);
      if (sampled.length < 6) return;

      // 1. Relax sharp corners into buttery C2 organic bends
      const relaxed = relaxSpine(sampled, 5);

      // 2. Apply subtle, graceful serpentine slither wave
      const spine: Vec2[] = relaxed.map((pt, i) => {
        const t = i / (relaxed.length - 1);
        const prev = relaxed[Math.max(0, i - 1)];
        const next = relaxed[Math.min(relaxed.length - 1, i + 1)];
        const dx = next.x - prev.x;
        const dy = next.y - prev.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const envelope = Math.sin(t * Math.PI) * Math.min(1, t * 3.2);
        const wave = Math.sin(eng.slitherPhase - t * 8.2) * 6.4 * envelope;
        return {
          x: pt.x + nx * wave,
          y: pt.y + ny * wave,
        };
      });

      // Compute smooth unit tangents and normals along spine
      const tangents: Vec2[] = [];
      const normals: Vec2[] = [];
      for (let i = 0; i < spine.length; i++) {
        const prev = spine[Math.max(0, i - 1)];
        const next = spine[Math.min(spine.length - 1, i + 1)];
        let tx = prev.x - next.x;
        let ty = prev.y - next.y;
        const len = Math.hypot(tx, ty) || 1;
        tx /= len;
        ty /= len;
        tangents.push({ x: tx, y: ty });
        normals.push({ x: -ty, y: tx });
      }

      // 3. Main uniform-thickness body path (neck -> ~67% of body)
      const mainPts = spine.slice(0, MAIN_BODY_END_IDX + 1);
      const mainD = pointsToCatmullRomPath(mainPts);

      shadowMainRef.current?.setAttribute("d", mainD);
      outlineMainRef.current?.setAttribute("d", mainD);
      fillMainRef.current?.setAttribute("d", mainD);
      maskMainRef.current?.setAttribute("d", mainD);

      // 4. Clean gradual taper along tail segments (67% -> 100%)
      for (let k = 0; k < TAIL_SEGMENTS; k++) {
        const i0 = MAIN_BODY_END_IDX + k;
        const i1 = Math.min(spine.length - 1, i0 + 1);
        const p0 = spine[Math.max(0, i0 - 1)];
        const p1 = spine[i0];
        const p2 = spine[i1];
        const p3 = spine[Math.min(spine.length - 1, i1 + 1)];

        const cp1x = p1.x + (p2.x - p0.x) / 6;
        const cp1y = p1.y + (p2.y - p0.y) / 6;
        const cp2x = p2.x - (p3.x - p1.x) / 6;
        const cp2y = p2.y - (p3.y - p1.y) / 6;

        const segD = `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;

        const u = smoothstep((k + 0.5) / TAIL_SEGMENTS);
        const outerW = BODY_OUTER_W - (BODY_OUTER_W - TAIL_TIP_OUTER_W) * u;
        const innerW = BODY_INNER_W - (BODY_INNER_W - TAIL_TIP_INNER_W) * u;

        const sEl = shadowTailRefs.current[k];
        if (sEl) {
          sEl.setAttribute("d", segD);
          sEl.setAttribute("stroke-width", outerW.toFixed(1));
        }

        const oEl = outlineTailRefs.current[k];
        if (oEl) {
          oEl.setAttribute("d", segD);
          oEl.setAttribute("stroke-width", outerW.toFixed(1));
        }

        const fEl = fillTailRefs.current[k];
        if (fEl) {
          fEl.setAttribute("d", segD);
          fEl.setAttribute("stroke-width", innerW.toFixed(1));
        }

        const mEl = maskTailRefs.current[k];
        if (mEl) {
          mEl.setAttribute("d", segD);
          mEl.setAttribute("stroke-width", innerW.toFixed(1));
        }
      }

      // 5. Harmonious internal details (strictly clipped inside inner body mask!)
      const bellySign = eng.flipY >= 0 ? -1 : 1;
      const bellyPts: Vec2[] = [];
      const highlightPts: Vec2[] = [];

      for (let i = 1; i < spine.length - 3; i++) {
        const u =
          i <= MAIN_BODY_END_IDX
            ? 0
            : smoothstep((i - MAIN_BODY_END_IDX) / TAIL_SEGMENTS);
        const halfInner = (BODY_INNER_W - (BODY_INNER_W - TAIL_TIP_INNER_W) * u) * 0.5;
        bellyPts.push({
          x: spine[i].x + normals[i].x * (halfInner * 0.58 * bellySign),
          y: spine[i].y + normals[i].y * (halfInner * 0.58 * bellySign),
        });
        highlightPts.push({
          x: spine[i].x - normals[i].x * (halfInner * 0.44 * bellySign),
          y: spine[i].y - normals[i].y * (halfInner * 0.44 * bellySign),
        });
      }

      bellyPathRef.current?.setAttribute("d", pointsToCatmullRomPath(bellyPts));
      highlightPathRef.current?.setAttribute(
        "d",
        pointsToCatmullRomPath(highlightPts.slice(1, -2))
      );

      // Well-spaced pastel pink spots (#FDA3B8) smoothly following dorsal contour
      for (let s = 0; s < SPOT_COUNT; s++) {
        const el = spotRefs.current[s];
        if (!el) continue;
        const t = 0.14 + (s / (SPOT_COUNT - 1)) * 0.62;
        const idx = Math.min(spine.length - 1, Math.round(t * (spine.length - 1)));
        const pt = spine[idx];
        const tan = tangents[idx];
        const norm = normals[idx];
        const u =
          idx <= MAIN_BODY_END_IDX
            ? 0
            : smoothstep((idx - MAIN_BODY_END_IDX) / TAIL_SEGMENTS);
        const halfInner = (BODY_INNER_W - (BODY_INNER_W - TAIL_TIP_INNER_W) * u) * 0.5;
        const angleDeg = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
        const offset = s % 2 === 0 ? -0.42 : -0.14;
        const cx = pt.x + norm.x * halfInner * offset * -bellySign;
        const cy = pt.y + norm.y * halfInner * offset * -bellySign;
        const rx = halfInner * (s % 2 === 0 ? 0.62 : 0.44);
        const ry = halfInner * (s % 2 === 0 ? 0.36 : 0.28);

        el.setAttribute("cx", cx.toFixed(1));
        el.setAttribute("cy", cy.toFixed(1));
        el.setAttribute("rx", rx.toFixed(1));
        el.setAttribute("ry", ry.toFixed(1));
        el.setAttribute(
          "transform",
          `rotate(${angleDeg.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})`
        );
      }

      // 6. Rattle tail (exact cola-rattle.svg) aligned cleanly to tapered tip
      const tailEnd = spine[spine.length - 1];
      const tailPrev = spine[spine.length - 4];
      const tailAngle =
        (Math.atan2(tailEnd.y - tailPrev.y, tailEnd.x - tailPrev.x) * 180) / Math.PI +
        Math.sin(eng.slitherPhase * 2.0) * 4.5;
      tailGroupRef.current?.setAttribute(
        "transform",
        `translate(${tailEnd.x.toFixed(1)} ${tailEnd.y.toFixed(1)}) rotate(${tailAngle.toFixed(1)})`
      );

      // 7. Exact original kawaii head (cabeza-head.svg) seamlessly fused to neck
      const headPos = spine[0];
      const headDeg = (eng.heading * 180) / Math.PI;
      headGroupRef.current?.setAttribute(
        "transform",
        `translate(${headPos.x.toFixed(1)} ${headPos.y.toFixed(1)}) rotate(${headDeg.toFixed(1)})`
      );

      const flipScale =
        eng.flipY >= 0 ? Math.max(0.22, eng.flipY) : Math.min(-0.22, eng.flipY);
      headFlipRef.current?.setAttribute("transform", `scale(1 ${flipScale.toFixed(3)})`);

      if (eng.biteTimer > 0) {
        const p = 1 - eng.biteTimer / 0.26;
        const sx = 1 + Math.sin(p * Math.PI) * 0.11;
        const sy = 1 - Math.sin(p * Math.PI) * 0.08;
        headBiteRef.current?.setAttribute(
          "transform",
          `scale(${sx.toFixed(3)} ${sy.toFixed(3)})`
        );
      } else {
        const breathe = 1 + Math.sin(eng.slitherPhase * 0.65) * 0.018;
        headBiteRef.current?.setAttribute(
          "transform",
          `scale(${breathe.toFixed(3)} ${(2 - breathe).toFixed(3)})`
        );
      }
    };

    renderSnakeGeometry();
    if (reducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const planNextLeg = () => {
      if (eng.remaining.length === 0) {
        eng.pauseTimer = 2.6;
        eng.currentTarget = null;
        setActiveTechIndex(null);
        return;
      }

      const plan = chooseNextPath(
        eng.headCell,
        eng.prevCell,
        eng.remaining,
        eng.preferredTarget
      );

      if (!plan) {
        eng.remaining = TECHNOLOGIES.map((_, idx) => idx);
        eng.collectedCount = 0;
        eng.preferredTarget = null;
        eng.headCell = { ...INITIAL_SNAKE[0] };
        eng.prevCell = { ...INITIAL_SNAKE[1] };
        eng.trail = buildInitialTrail();
        setCollected([]);
        setRemaining([...eng.remaining]);
        return;
      }

      const built = buildFilletedPoints(eng.trail[0], plan.path);
      eng.pathPoints = built.pts;
      eng.pathIndex = 0;
      eng.currentTarget = plan.techIndex;
      setActiveTechIndex(plan.techIndex);
    };

    if (eng.pathPoints.length === 0) {
      planNextLeg();
    }

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (pausedRef.current) {
        renderSnakeGeometry();
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      eng.slitherPhase += dt * 4.8;
      if (eng.biteTimer > 0) eng.biteTimer = Math.max(0, eng.biteTimer - dt);

      if (eng.pauseTimer > 0) {
        eng.pauseTimer -= dt;
        if (eng.pauseTimer <= 0) {
          eng.remaining = TECHNOLOGIES.map((_, idx) => idx);
          eng.collectedCount = 0;
          eng.preferredTarget = null;
          setCollected([]);
          setRemaining([...eng.remaining]);
          setPickupBurst(null);
          planNextLeg();
        }
        renderSnakeGeometry();
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      let budget = SNAKE_SPEED * dt;
      while (budget > 0 && eng.pathPoints.length > 0) {
        const targetPt = eng.pathPoints[eng.pathIndex];
        const head = eng.trail[0];
        const dx = targetPt.x - head.x;
        const dy = targetPt.y - head.y;
        const dist = Math.hypot(dx, dy);

        if (dist <= budget) {
          if (dist > 0.2) {
            eng.trail.unshift({ x: targetPt.x, y: targetPt.y });
          }
          budget -= dist;
          eng.pathIndex++;

          const cx = Math.max(
            0,
            Math.min(BOARD_COLS - 1, Math.floor(targetPt.x / CELL_SIZE))
          );
          const cy = Math.max(
            0,
            Math.min(BOARD_ROWS - 1, Math.floor(targetPt.y / CELL_SIZE))
          );
          if (cx !== eng.headCell.x || cy !== eng.headCell.y) {
            eng.prevCell = { ...eng.headCell };
            eng.headCell = { x: cx, y: cy };
          }

          if (eng.pathIndex >= eng.pathPoints.length) {
            if (
              eng.currentTarget !== null &&
              eng.remaining.includes(eng.currentTarget)
            ) {
              const eatenIdx = eng.currentTarget;
              eng.remaining = eng.remaining.filter((i) => i !== eatenIdx);
              eng.collectedCount += 1;
              if (eng.preferredTarget === eatenIdx) eng.preferredTarget = null;
              eng.biteTimer = 0.26;
              eng.pickupCounter += 1;

              const burstId = eng.pickupCounter;
              setRemaining([...eng.remaining]);
              setCollected((prev) =>
                prev.includes(eatenIdx) ? prev : [...prev, eatenIdx]
              );
              setPickupBurst({
                id: burstId,
                techIndex: eatenIdx,
                position: TECHNOLOGIES[eatenIdx].position,
              });
            }
            eng.pathPoints = [];
            planNextLeg();
            break;
          }
        } else {
          const nx = head.x + (dx / dist) * budget;
          const ny = head.y + (dy / dist) * budget;
          eng.trail.unshift({ x: nx, y: ny });

          const desiredHeading = Math.atan2(dy, dx);
          eng.heading = lerpAngle(eng.heading, desiredHeading, Math.min(1, dt * 12));

          const desiredFlip = Math.cos(eng.heading) < -0.15 ? -1 : 1;
          eng.flipY += (desiredFlip - eng.flipY) * Math.min(1, dt * 10);

          budget = 0;
        }
      }

      const maxKeepLen = BASE_LENGTH + MAX_EXTRA_LENGTH + 90;
      let acc = 0;
      for (let i = 1; i < eng.trail.length; i++) {
        acc += Math.hypot(
          eng.trail[i].x - eng.trail[i - 1].x,
          eng.trail[i].y - eng.trail[i - 1].y
        );
        if (acc > maxKeepLen) {
          eng.trail.length = i + 1;
          break;
        }
      }

      renderSnakeGeometry();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const handleResetSnake = useCallback(() => {
    const eng = engineRef.current;
    eng.remaining = TECHNOLOGIES.map((_, idx) => idx);
    eng.collectedCount = 0;
    eng.preferredTarget = null;
    eng.currentTarget = null;
    eng.headCell = { ...INITIAL_SNAKE[0] };
    eng.prevCell = { ...INITIAL_SNAKE[1] };
    eng.trail = buildInitialTrail();
    eng.pathPoints = [];
    eng.pathIndex = 0;
    eng.heading = 0;
    eng.flipY = 1;
    eng.pauseTimer = 0;
    eng.biteTimer = 0;
    setCollected([]);
    setRemaining([...eng.remaining]);
    setPickupBurst(null);
    setActiveTechIndex(null);
  }, []);

  const lastCollected =
    collected.length > 0 ? TECHNOLOGIES[collected[collected.length - 1]] : null;

  return (
    <section
      id="stack"
      className="scroll-mt-24 border-t border-[var(--border)] py-12 sm:py-16"
      aria-labelledby="tech-title"
    >
      <div className="mb-5 flex flex-col gap-2 sm:mb-6">
        <p className="font-mono-ui text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--berry-deep)]">
          02 / mi caja de herramientas
        </p>
        <h2
          id="tech-title"
          className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--plum)] sm:text-[36px]"
        >
          Herramientas y tecnologías
        </h2>
        <p className="max-w-[580px] text-[15px] leading-[1.7] text-[var(--muted-text)] sm:text-[16px]">
          Una muestra interactiva de las herramientas y lenguajes con los que trabajo, junto a su resumen por especialidad:
        </p>
      </div>

      <div className="rounded-[20px] border border-[#b9e5be] bg-gradient-to-br from-[#fffdfb] to-[#f8fff8] p-3 shadow-[0_12px_32px_rgba(28,87,45,0.06)] sm:p-5">
        {/* Toolbar: collected technologies, controls & score */}
        <div className="mb-3.5 flex flex-wrap items-end justify-between gap-3 sm:mb-4">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <p className="flex items-center gap-2 text-[12px] font-bold text-[var(--forest)] sm:text-[13px]">
              <span
                className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--berry)] shadow-[0_0_0_4px_var(--petal)]"
                aria-hidden="true"
              />
              Tecnologías recogidas
            </p>
            <div className="flex min-h-[30px] flex-wrap items-center gap-1.5">
              {collected.length === 0 ? (
                <span className="text-[12px] font-medium text-[#5c7e64]">
                  ¡A cazar!
                </span>
              ) : (
                collected.map((idx) => {
                  const tech = TECHNOLOGIES[idx];
                  return (
                    <span
                      key={tech.name}
                      title={tech.name}
                      className="animate-collected-pop group relative inline-flex h-[30px] w-[30px] items-center justify-center rounded-[10px] border border-[#dcebd9] bg-white shadow-[0_2px_6px_rgba(45,27,34,0.08)] transition-transform hover:-translate-y-0.5 sm:h-[32px] sm:w-[32px]"
                    >
                      <TechIcon tech={tech} />
                    </span>
                  );
                })
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {!reducedMotion && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#c5e8c9] bg-white px-2.5 py-1 text-[11px] font-semibold text-[var(--forest)] transition-colors hover:bg-[#ecffef]"
                >
                  {paused ? (
                    <>
                      <Play className="h-3 w-3" aria-hidden="true" />
                      <span>Reanudar</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3 w-3" aria-hidden="true" />
                      <span>Pausar</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleResetSnake}
                  aria-label="Reiniciar recorrido de la serpiente"
                  title="Reiniciar recorrido"
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#c5e8c9] bg-white text-[var(--forest)] transition-colors hover:bg-[#ecffef]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            )}

            <div className="flex flex-col items-end gap-0.5">
              <p className="font-mono-ui whitespace-nowrap text-[10px] uppercase tracking-[0.08em] text-[#4c7256] sm:text-[11px]">
                RECOGIDAS{" "}
                <strong className="text-[15px] font-bold text-[var(--berry-deep)] sm:text-[16px]">
                  {collected.length}
                </strong>{" "}
                / {TECHNOLOGIES.length}
              </p>
              <span className="hidden text-[11px] text-[#6d8a74] sm:inline">
                Toca un ícono para guiarla
              </span>
            </div>
          </div>
        </div>

        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          {lastCollected
            ? `${lastCollected.name} recogido. ${collected.length} de ${TECHNOLOGIES.length} tecnologías.`
            : `La serpiente busca ${TECHNOLOGIES.length} tecnologías entre ${PINE_POSITIONS.length} pinos.`}
        </p>

        {/* Interactive Matcha Meadow Board */}
        <div
          role="group"
          aria-label={`Tablero verde con ${remaining.length} tecnologías pendientes y ${PINE_POSITIONS.length} pinos como obstáculos.`}
          className="relative isolate grid aspect-[9/5] w-full grid-cols-9 grid-rows-5 overflow-hidden rounded-[14px] border-2 border-[var(--matcha)] bg-[#c9f7ce] shadow-[inset_0_3px_12px_rgba(28,87,45,0.1)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.34) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.34) 1px, transparent 1px), radial-gradient(circle at 20% 25%, rgba(181,255,195,0.9), transparent 55%), radial-gradient(circle at 82% 78%, rgba(146,225,161,0.45), transparent 50%)",
            backgroundSize: "11.1111% 20%, 11.1111% 20%, 100% 100%, 100% 100%",
          }}
        >
          {/* 4 Pine tree obstacles */}
          {PINE_POSITIONS.map((pos, i) => (
            <span
              key={`pine-${i}`}
              className="pointer-events-none relative z-[2] grid h-[86%] w-[74%] place-items-center place-self-center"
              style={{ gridColumn: pos.x + 1, gridRow: pos.y + 1 }}
              aria-hidden="true"
            >
              <Image
                src="/images/snake-assets/pine.svg"
                alt=""
                width={120}
                height={120}
                draggable={false}
                className="h-full w-full object-contain drop-shadow-[0_3px_3px_rgba(28,87,45,0.22)]"
              />
            </span>
          ))}

          {/* Remaining technologies on the meadow */}
          {remaining.map((techIdx) => {
            const tech = TECHNOLOGIES[techIdx];
            const isTarget = activeTechIndex === techIdx;
            return (
              <button
                key={tech.name}
                type="button"
                onClick={() => handleSelectTech(techIdx)}
                title={`${tech.name} — haz clic para que la serpiente vaya aquí`}
                aria-label={`Tecnología ${tech.name}`}
                className={`animate-food-bob relative z-[3] grid aspect-square w-[74%] cursor-pointer place-items-center place-self-center rounded-[10px] border bg-gradient-to-br from-white to-[#fff2f7] transition-all duration-200 hover:scale-110 sm:w-[70%] sm:rounded-[12px] ${
                  isTarget
                    ? "border-[var(--berry)] shadow-[0_0_0_3px_rgba(252,91,158,0.24),0_4px_10px_rgba(168,28,86,0.2)]"
                    : "border-[#f3b6cc] shadow-[0_3px_7px_rgba(45,27,34,0.12),inset_0_1px_2px_#fff]"
                }`}
                style={{
                  gridColumn: tech.position.x + 1,
                  gridRow: tech.position.y + 1,
                  animationDelay: `${(techIdx % 4) * -0.45}s`,
                }}
              >
                <TechIcon tech={tech} />
              </button>
            );
          })}

          {/* Brief shrink-out animation on just-eaten technology (under snake so curve stays clean) */}
          {pickupBurst && (
            <span
              key={`eat-${pickupBurst.id}`}
              className="animate-food-eat pointer-events-none relative z-[4] grid aspect-square w-[70%] place-items-center place-self-center rounded-[12px] border border-[var(--berry)] bg-white"
              style={{
                gridColumn: pickupBurst.position.x + 1,
                gridRow: pickupBurst.position.y + 1,
              }}
              aria-hidden="true"
            >
              <TechIcon tech={TECHNOLOGIES[pickupBurst.techIndex]} />
            </span>
          )}

          {/* Continuous 60fps Articulated Kawaii Snake SVG Layer */}
          <svg
            viewBox={`0 0 ${BOARD_W} ${BOARD_H}`}
            className="pointer-events-none absolute inset-0 z-[5] h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              {/* Soft blush-to-cream body gradient matching image.svg */}
              <linearGradient
                id="snake-body-grad"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="900"
                y2="500"
              >
                <stop offset="0%" stopColor="#FFC1D2" />
                <stop offset="50%" stopColor="#FFCDD9" />
                <stop offset="100%" stopColor="#FFE9E4" />
              </linearGradient>

              {/* Inner body mask: cleanly clips all spots, belly & shine inside the #6D3B3B outline */}
              <mask id="snake-inner-mask">
                <rect x="0" y="0" width={BOARD_W} height={BOARD_H} fill="black" />
                <path
                  ref={maskMainRef}
                  fill="none"
                  stroke="white"
                  strokeWidth={BODY_INNER_W}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {Array.from({ length: TAIL_SEGMENTS }).map((_, k) => (
                  <path
                    key={`mask-tail-${k}`}
                    ref={(el) => {
                      maskTailRefs.current[k] = el;
                    }}
                    fill="none"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
              </mask>

              <filter
                id="snake-head-shadow"
                x="-18%"
                y="-18%"
                width="136%"
                height="136%"
              >
                <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" />
                <feOffset dx="0" dy="3.5" />
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.18" />
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Layer 0: Soft contact shadow */}
            <g
              transform="translate(0 6)"
              opacity="0.16"
              fill="none"
              stroke="#1C572D"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path ref={shadowMainRef} strokeWidth={BODY_OUTER_W} />
              {Array.from({ length: TAIL_SEGMENTS }).map((_, k) => (
                <path
                  key={`shadow-tail-${k}`}
                  ref={(el) => {
                    shadowTailRefs.current[k] = el;
                  }}
                />
              ))}
            </g>

            {/* Layer 1: Articulated Rattle Tail (exact cola-rattle.svg) */}
            <g ref={tailGroupRef}>
              <image
                href="/images/snake-assets/cola-rattle.svg"
                x="-6"
                y="-19"
                width="52"
                height="38"
                preserveAspectRatio="xMidYMid meet"
              />
            </g>

            {/* Layer 2: Continuous, uniform #6D3B3B outline along main body + tapered tail */}
            <g
              fill="none"
              stroke="#6D3B3B"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path ref={outlineMainRef} strokeWidth={BODY_OUTER_W} />
              {Array.from({ length: TAIL_SEGMENTS }).map((_, k) => (
                <path
                  key={`outline-tail-${k}`}
                  ref={(el) => {
                    outlineTailRefs.current[k] = el;
                  }}
                />
              ))}
            </g>

            {/* Layer 3: Seamless pastel pink inner body fill */}
            <g
              fill="none"
              stroke="url(#snake-body-grad)"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path ref={fillMainRef} strokeWidth={BODY_INNER_W} />
              {Array.from({ length: TAIL_SEGMENTS }).map((_, k) => (
                <path
                  key={`fill-tail-${k}`}
                  ref={(el) => {
                    fillTailRefs.current[k] = el;
                  }}
                />
              ))}
            </g>

            {/* Layer 4: Clean masked internal details (belly, pastel spots & soft gloss) */}
            <g mask="url(#snake-inner-mask)">
              {/* Light creamy belly band */}
              <path
                ref={bellyPathRef}
                fill="none"
                stroke="#FFF3EF"
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.82"
              />

              {/* Harmonious pastel pink dorsal spots */}
              <g fill="#FDA3B8" opacity="0.84">
                {Array.from({ length: SPOT_COUNT }).map((_, i) => (
                  <ellipse
                    key={`spot-${i}`}
                    ref={(el) => {
                      spotRefs.current[i] = el;
                    }}
                  />
                ))}
              </g>

              {/* Soft continuous dorsal highlight sheen */}
              <path
                ref={highlightPathRef}
                fill="none"
                stroke="#FFF9F7"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.72"
              />
            </g>

            {/* Layer 5: Exact Kawaii Head from image.svg / cabeza.svg */}
            <g ref={headGroupRef} filter="url(#snake-head-shadow)">
              <g ref={headFlipRef}>
                <g ref={headBiteRef}>
                  {/* Soft blush neck bridge for zero-seam join */}
                  <circle cx="0" cy="0" r="18" fill="url(#snake-body-grad)" />
                  <g transform="rotate(-10)">
                    <image
                      href="/images/snake-assets/cabeza-head.svg"
                      x="-36"
                      y="-55"
                      width="116"
                      height="86"
                      preserveAspectRatio="xMidYMid meet"
                    />
                  </g>
                </g>
              </g>
            </g>
          </svg>
        </div>
      </div>

      {/* Categorized Stack Overview for Quick Reading */}
      <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {STACK_GROUPS.map((group) => (
          <article
            key={group.id}
            className={`rounded-[18px] border p-4 shadow-[0_6px_18px_rgba(45,27,34,0.03)] ${STACK_TONE[group.tone]}`}
          >
            <h3 className="font-display text-[17px] font-bold leading-snug text-[var(--plum)]">
              {group.title}
            </h3>
            <p className="mt-1 text-[12px] leading-relaxed text-[var(--muted-text)]">
              {group.subtitle}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="font-mono-ui rounded-full border border-white/90 bg-white/85 px-2.5 py-0.5 text-[10.5px] font-medium text-[var(--plum)] shadow-2xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const STACK_TONE: Record<StackGroup["tone"], string> = {
  blush: "border-[#f3d1df] bg-[#fff5f9]",
  matcha: "border-[#c4ebc9] bg-[#f3fff5]",
  cream: "border-[#eed8c2] bg-[#fff9f1]",
  lavender: "border-[#dcd3f8] bg-[#f7f4ff]",
};
