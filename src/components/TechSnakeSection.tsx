"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import Image from "next/image";
import { type CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import {
  BOARD_COLS,
  BOARD_ROWS,
  INITIAL_SNAKE,
  PINE_POSITIONS,
  STACK_GROUPS,
  TECHNOLOGIES,
  type GridPoint,
  type TechnologyItem,
} from "@/data/portfolio";

const CELL_SIZE = 100;
const BOARD_W = BOARD_COLS * CELL_SIZE; // 900
const BOARD_H = BOARD_ROWS * CELL_SIZE; // 500
const NUM_SPINE = 36;
const MAIN_BODY_END_IDX = 22; // uniform thickness from neck to ~63% of body
const TAIL_SEGMENTS = NUM_SPINE - 1 - MAIN_BODY_END_IDX; // 13 smooth tapered tail segments
const SPOT_COUNT = 7;
const CORNER_FILLET = 48;
const SNAKE_SPEED = 235; // calm, natural, organic speed (px/sec)
const BASE_LENGTH = 230;
const MAX_EXTRA_LENGTH = 85;

// Sleek proportions with crisp 3px #6D3B3B outline
const BODY_OUTER_W = 26;
const BODY_INNER_W = 20;
const TAIL_TIP_OUTER_W = 9;
const TAIL_TIP_INNER_W = 5;

// Symmetrical top-down organic kawaii head (never flips or squishes at any angle 0-360°)
const HEAD_OUTER_PATH =
  "M -8 -13 C 3 -16.5, 19 -14.5, 24.5 -5.5 C 26.8 -1.4, 26.8 1.4, 24.5 5.5 C 19 14.5, 3 16.5, -8 13 C -14 11, -14.5 -11, -8 -13 Z";
const HEAD_INNER_PATH =
  "M -7.5 -10 C 3 -13.2, 16.5 -11.4, 21.3 -4.1 C 23.3 -0.9, 23.3 0.9, 21.3 4.1 C 16.5 11.4, 3 13.2, -7.5 10 C -12.5 8.4, -12.8 -8.4, -7.5 -10 Z";

interface Vec2 {
  x: number;
  y: number;
}

interface PickupBurst {
  id: number;
  techIndex: number;
  position: GridPoint;
}

const STAR_PARTICLES: {
  sx: string;
  sy: string;
  size: number;
  color: string;
  delay: string;
  fourPoint: boolean;
}[] = [
  { sx: "-34px", sy: "-28px", size: 15, color: "#FFD43B", delay: "0ms", fourPoint: true },
  { sx: "32px", sy: "-30px", size: 13, color: "#FFBE0B", delay: "35ms", fourPoint: false },
  { sx: "0px", sy: "-38px", size: 16, color: "#FFE066", delay: "20ms", fourPoint: false },
  { sx: "-38px", sy: "12px", size: 12, color: "#FFE066", delay: "55ms", fourPoint: false },
  { sx: "36px", sy: "14px", size: 14, color: "#FFD43B", delay: "40ms", fourPoint: true },
  { sx: "-16px", sy: "34px", size: 11, color: "#FFBE0B", delay: "65ms", fourPoint: true },
  { sx: "18px", sy: "32px", size: 12, color: "#FFD43B", delay: "50ms", fourPoint: false },
];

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

function getDirectionIndex(from: GridPoint, to: GridPoint): number {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  return DIRECTIONS.findIndex((d) => d.x === dx && d.y === dy);
}

function getOccupiedBodyCells(
  trail: Vec2[],
  displayLength: number,
  headCell: GridPoint,
  prevCell: GridPoint
): Set<string> {
  const occupied = new Set<string>([keyOf(prevCell)]);
  const samples = sampleTrail(trail, 10, displayLength);
  for (const pt of samples) {
    const cx = Math.max(0, Math.min(BOARD_COLS - 1, Math.floor(pt.x / CELL_SIZE)));
    const cy = Math.max(0, Math.min(BOARD_ROWS - 1, Math.floor(pt.y / CELL_SIZE)));
    occupied.add(`${cx},${cy}`);
  }
  occupied.delete(keyOf(headCell));
  return occupied;
}

/**
 * Shortest-smooth-path search on the 9x5 grid.
 * Strictly forbids 180-degree U-turns onto the neck and favors sweeping sideways paths
 * over vertical zig-zags while avoiding all pines and occupied body cells.
 */
function findSmoothPath(
  start: GridPoint,
  prevCell: GridPoint,
  goal: GridPoint,
  blocked: Set<string>
): { path: GridPoint[]; cost: number } | null {
  if (start.x === goal.x && start.y === goal.y) return null;

  const initDir = getDirectionIndex(prevCell, start);
  const startState = `${keyOf(start)}:${initDir}`;

  interface SearchNode {
    state: string;
    cell: GridPoint;
    dir: number;
    cost: number;
  }

  const dist = new Map<string, number>([[startState, 0]]);
  const parent = new Map<string, string | null>([[startState, null]]);
  const cellOf = new Map<string, GridPoint>([[startState, start]]);
  const queue: SearchNode[] = [
    { state: startState, cell: start, dir: initDir, cost: 0 },
  ];

  while (queue.length > 0) {
    let bestIdx = 0;
    for (let i = 1; i < queue.length; i++) {
      if (queue[i].cost < queue[bestIdx].cost) bestIdx = i;
    }
    const cur = queue.splice(bestIdx, 1)[0];
    if (cur.cost > (dist.get(cur.state) ?? Infinity)) continue;

    if (cur.cell.x === goal.x && cur.cell.y === goal.y) {
      const path: GridPoint[] = [];
      let trace: string | null = cur.state;
      while (trace && trace !== startState) {
        const node = cellOf.get(trace);
        if (!node) return null;
        path.push(node);
        trace = parent.get(trace) ?? null;
      }
      return { path: path.reverse(), cost: cur.cost };
    }

    for (let dIdx = 0; dIdx < DIRECTIONS.length; dIdx++) {
      // Strictly forbid 180-degree reversal onto own body
      if (cur.dir !== -1 && dIdx === (cur.dir + 2) % 4) continue;

      const d = DIRECTIONS[dIdx];
      const next: GridPoint = { x: cur.cell.x + d.x, y: cur.cell.y + d.y };
      const nk = keyOf(next);
      if (!inBounds(next) || PINE_SET.has(nk)) continue;
      if (blocked.has(nk) && !(next.x === goal.x && next.y === goal.y)) continue;

      const turnPenalty = cur.dir !== -1 && dIdx !== cur.dir ? 0.35 : 0;
      const verticalPenalty = d.y !== 0 ? 0.15 : 0;
      const nextCost = cur.cost + 1 + turnPenalty + verticalPenalty;
      const nextState = `${nk}:${dIdx}`;

      if (nextCost < (dist.get(nextState) ?? Infinity)) {
        dist.set(nextState, nextCost);
        parent.set(nextState, cur.state);
        cellOf.set(nextState, next);
        queue.push({ state: nextState, cell: next, dir: dIdx, cost: nextCost });
      }
    }
  }

  return null;
}

function chooseNextPath(
  headCell: GridPoint,
  prevCell: GridPoint,
  remainingIndices: number[],
  preferredIndex: number | null,
  bodyBlocked: Set<string>
): { techIndex: number; path: GridPoint[] } | null {
  if (remainingIndices.length === 0) return null;

  const tryTarget = (idx: number) => {
    const target = TECHNOLOGIES[idx].position;
    if (target.x === headCell.x && target.y === headCell.y) return null;
    const res = findSmoothPath(headCell, prevCell, target, bodyBlocked);
    return res && res.path.length > 0
      ? { techIndex: idx, path: res.path, cost: res.cost }
      : null;
  };

  if (preferredIndex !== null && remainingIndices.includes(preferredIndex)) {
    const direct = tryTarget(preferredIndex);
    if (direct) return { techIndex: direct.techIndex, path: direct.path };
  }

  let best: { techIndex: number; path: GridPoint[]; cost: number } | null = null;
  for (const idx of remainingIndices) {
    const candidate = tryTarget(idx);
    if (candidate && (!best || candidate.cost < best.cost)) {
      best = candidate;
    }
  }

  return best ? { techIndex: best.techIndex, path: best.path } : null;
}

/**
 * Picks a smooth horizontal-biased roaming loop through open meadow tiles
 * (no pines, no body self-overlap, no 180° U-turns) to glide cleanly when clearing the body.
 */
function buildRoamPath(
  headCell: GridPoint,
  prevCell: GridPoint,
  bodyBlocked: Set<string>,
  steps = 3
): GridPoint[] {
  const path: GridPoint[] = [];
  let cur = { ...headCell };
  let prev = { ...prevCell };
  const visited = new Set<string>([keyOf(cur)]);

  for (let s = 0; s < steps; s++) {
    const curDx = cur.x - prev.x;
    const curDy = cur.y - prev.y;

    const candidates = DIRECTIONS.map((d) => ({
      cell: { x: cur.x + d.x, y: cur.y + d.y },
      straight: d.x === curDx && d.y === curDy ? 1 : 0,
      horizontal: Math.abs(d.x),
      isBack: cur.x + d.x === prev.x && cur.y + d.y === prev.y,
    })).filter((c) => inBounds(c.cell) && !PINE_SET.has(keyOf(c.cell)));

    const cleanFresh = candidates.filter(
      (c) => !c.isBack && !bodyBlocked.has(keyOf(c.cell)) && !visited.has(keyOf(c.cell))
    );
    const cleanNonBack = candidates.filter(
      (c) => !c.isBack && !bodyBlocked.has(keyOf(c.cell))
    );
    const nonBack = candidates.filter((c) => !c.isBack);
    const pool =
      cleanFresh.length > 0
        ? cleanFresh
        : cleanNonBack.length > 0
          ? cleanNonBack
          : nonBack.length > 0
            ? nonBack
            : candidates;
    if (pool.length === 0) break;

    // Strongly favor continuing straight and sideways while gently staying near center
    pool.sort((a, b) => {
      const scoreA =
        Math.hypot(a.cell.x - 4, a.cell.y - 2) * 0.35 -
        a.straight * 0.85 -
        a.horizontal * 0.45;
      const scoreB =
        Math.hypot(b.cell.x - 4, b.cell.y - 2) * 0.35 -
        b.straight * 0.85 -
        b.horizontal * 0.45;
      return scoreA - scoreB;
    });

    const chosen = pool[0].cell;
    path.push(chosen);
    visited.add(keyOf(chosen));
    prev = cur;
    cur = chosen;
  }

  return path;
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

function relaxSpine(pts: Vec2[], passes = 7): Vec2[] {
  let cur = pts.map((p) => ({ ...p }));
  for (let pass = 0; pass < passes; pass++) {
    const next = cur.map((p) => ({ ...p }));
    for (let i = 1; i < cur.length - 1; i++) {
      const weight = i === 1 ? 0.25 : 0.48;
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
 * Converts a sub-range [startIdx..endIdx] of the full spine into a Catmull-Rom Cubic Bézier path
 * using the full spine's neighbor points for true C1 continuity across the body-to-tail seam.
 */
function spineRangeToCatmullRom(
  spine: Vec2[],
  startIdx: number,
  endIdx: number
): string {
  if (endIdx <= startIdx || spine.length < 2) return "";
  let d = `M ${spine[startIdx].x.toFixed(1)} ${spine[startIdx].y.toFixed(1)}`;
  for (let i = startIdx; i < endIdx; i++) {
    const p0 = spine[Math.max(0, i - 1)];
    const p1 = spine[i];
    const p2 = spine[i + 1];
    const p3 = spine[Math.min(spine.length - 1, i + 2)];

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
        className="h-[62%] w-[62%] object-contain"
        draggable={false}
      />
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="block h-[62%] w-[62%]"
      style={{ color: tech.color }}
      aria-hidden="true"
    >
      <path d={tech.path} fill="currentColor" />
    </svg>
  );
}

interface TechSnakeSectionProps {
  isIntroActive?: boolean;
}

export function TechSnakeSection({ isIntroActive = false }: TechSnakeSectionProps) {
  const [collected, setCollected] = useState<number[]>([]);
  const [remaining, setRemaining] = useState<number[]>(() =>
    TECHNOLOGIES.map((_, idx) => idx)
  );
  const [pickupBurst, setPickupBurst] = useState<PickupBurst | null>(null);
  const [activeTechIndex, setActiveTechIndex] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const pausedRef = useRef(false);
  const inViewRef = useRef(false);
  const blockedRef = useRef(isIntroActive);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    blockedRef.current = isIntroActive;
  }, [isIntroActive]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          inViewRef.current = entry.isIntersecting;
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Layered smooth stroke refs (zero React re-renders per frame)
  const shadowMainRef = useRef<SVGPathElement | null>(null);
  const shadowTailRefs = useRef<(SVGPathElement | null)[]>([]);
  const headShadowGroupRef = useRef<SVGGElement | null>(null);

  const outlineMainRef = useRef<SVGPathElement | null>(null);
  const outlineTailRefs = useRef<(SVGPathElement | null)[]>([]);
  const headOutlineGroupRef = useRef<SVGGElement | null>(null);

  const fillMainRef = useRef<SVGPathElement | null>(null);
  const fillTailRefs = useRef<(SVGPathElement | null)[]>([]);
  const headFillGroupRef = useRef<SVGGElement | null>(null);

  const maskMainRef = useRef<SVGPathElement | null>(null);
  const maskTailRefs = useRef<(SVGPathElement | null)[]>([]);

  const bellyPathRef = useRef<SVGPathElement | null>(null);
  const highlightPathRef = useRef<SVGPathElement | null>(null);
  const spotRefs = useRef<(SVGEllipseElement | null)[]>([]);

  const headDetailGroupRef = useRef<SVGGElement | null>(null);
  const tongueGroupRef = useRef<SVGGElement | null>(null);
  const openEyeGroupRef = useRef<SVGGElement | null>(null);
  const happyEyeGroupRef = useRef<SVGGElement | null>(null);
  const tailGroupRef = useRef<SVGGElement | null>(null);

  const engineRef = useRef({
    trail: buildInitialTrail(),
    headCell: { ...INITIAL_SNAKE[0] },
    prevCell: { ...INITIAL_SNAKE[1] },
    remaining: TECHNOLOGIES.map((_, idx) => idx),
    collectedCount: 0,
    displayLength: BASE_LENGTH,
    preferredTarget: null as number | null,
    currentTarget: null as number | null,
    pathPoints: [] as Vec2[],
    pathIndex: 0,
    heading: 0,
    slitherPhase: 0,
    biteTimer: 0,
    tongueTimer: 0,
    blinkTimer: 2.2,
    respawnTimer: 0,
    pickupCounter: 0,
  });

  const handleSelectTech = useCallback((techIndex: number) => {
    const eng = engineRef.current;
    if (!eng.remaining.includes(techIndex)) return;
    eng.preferredTarget = techIndex;
    const bodyBlocked = getOccupiedBodyCells(
      eng.trail,
      eng.displayLength,
      eng.headCell,
      eng.prevCell
    );
    const targetPlan = chooseNextPath(
      eng.headCell,
      eng.prevCell,
      eng.remaining,
      techIndex,
      bodyBlocked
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
      const sampled = sampleTrail(eng.trail, NUM_SPINE, eng.displayLength);
      if (sampled.length < 6) return;

      const relaxed = relaxSpine(sampled, 7);

      // Smooth organic serpentine wave along the full body
      const spine: Vec2[] = relaxed.map((pt, i) => {
        const t = i / (relaxed.length - 1);
        const prev = relaxed[Math.max(0, i - 1)];
        const next = relaxed[Math.min(relaxed.length - 1, i + 1)];
        const dx = next.x - prev.x;
        const dy = next.y - prev.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const envelope = Math.sin(t * Math.PI) * Math.min(1, 0.25 + t * 2.8);
        const wave = Math.sin(eng.slitherPhase - t * 7.6) * 5.0 * envelope;
        return {
          x: pt.x + nx * wave,
          y: pt.y + ny * wave,
        };
      });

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

      // Main uniform body path with C1 continuity into tail[0]
      const mainD = spineRangeToCatmullRom(spine, 0, MAIN_BODY_END_IDX);

      shadowMainRef.current?.setAttribute("d", mainD);
      outlineMainRef.current?.setAttribute("d", mainD);
      fillMainRef.current?.setAttribute("d", mainD);
      maskMainRef.current?.setAttribute("d", mainD);

      // Smooth gradual tail taper (exact C1 tangent continuity with mainD)
      for (let k = 0; k < TAIL_SEGMENTS; k++) {
        const i0 = MAIN_BODY_END_IDX + k;
        const segD = spineRangeToCatmullRom(spine, i0, Math.min(spine.length - 1, i0 + 1));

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

      // Centered top-down dorsal sheen + soft inner cream shading
      const fullInnerD = spineRangeToCatmullRom(spine, 1, spine.length - 4);
      bellyPathRef.current?.setAttribute("d", fullInnerD);
      highlightPathRef.current?.setAttribute(
        "d",
        spineRangeToCatmullRom(spine, 2, spine.length - 6)
      );

      // Symmetrical alternating dorsal spots along the smooth spine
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
        const sideOffset = s % 2 === 0 ? 0.24 : -0.24;
        const cx = pt.x + norm.x * halfInner * sideOffset;
        const cy = pt.y + norm.y * halfInner * sideOffset;
        const rx = halfInner * (s % 2 === 0 ? 0.54 : 0.42);
        const ry = halfInner * (s % 2 === 0 ? 0.34 : 0.28);

        el.setAttribute("cx", cx.toFixed(1));
        el.setAttribute("cy", cy.toFixed(1));
        el.setAttribute("rx", rx.toFixed(1));
        el.setAttribute("ry", ry.toFixed(1));
        el.setAttribute(
          "transform",
          `rotate(${angleDeg.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})`
        );
      }

      // Scaled Rattle Tail aligned smoothly with the final tail tangent
      const tailEnd = spine[spine.length - 1];
      const tailPrev = spine[spine.length - 4];
      const tailAngle =
        (Math.atan2(tailEnd.y - tailPrev.y, tailEnd.x - tailPrev.x) * 180) / Math.PI +
        Math.sin(eng.slitherPhase * 2.2) * 4.5;
      tailGroupRef.current?.setAttribute(
        "transform",
        `translate(${tailEnd.x.toFixed(1)} ${tailEnd.y.toFixed(1)}) rotate(${tailAngle.toFixed(1)})`
      );

      // Symmetrical Top-Down Kawaii Head (NEVER squishes or flips!)
      const headPos = spine[0];
      const swayDeg = Math.sin(eng.slitherPhase) * 4.0;
      const headDeg = (eng.heading * 180) / Math.PI + swayDeg;

      let biteSx = 1;
      let biteSy = 1;
      if (eng.biteTimer > 0) {
        const p = 1 - eng.biteTimer / 0.34;
        biteSx = 1 + Math.sin(p * Math.PI) * 0.13;
        biteSy = 1 - Math.sin(p * Math.PI) * 0.08;
      } else {
        const breathe = 1 + Math.sin(eng.slitherPhase * 0.7) * 0.02;
        biteSx = breathe;
        biteSy = 2 - breathe;
      }

      const headTransform = `translate(${headPos.x.toFixed(1)} ${headPos.y.toFixed(1)}) rotate(${headDeg.toFixed(1)}) scale(${biteSx.toFixed(3)} ${biteSy.toFixed(3)})`;
      headShadowGroupRef.current?.setAttribute("transform", headTransform);
      headOutlineGroupRef.current?.setAttribute("transform", headTransform);
      headFillGroupRef.current?.setAttribute("transform", headTransform);
      headDetailGroupRef.current?.setAttribute("transform", headTransform);

      // Animated Forked Tongue straight ahead from the snout
      let tongueExt = 0;
      if (eng.tongueTimer > 0) {
        const p = 1 - eng.tongueTimer / 0.42;
        tongueExt = Math.sin(p * Math.PI);
      } else if (eng.currentTarget !== null) {
        const targetCenter = cellCenter(TECHNOLOGIES[eng.currentTarget].position);
        const distToFood = Math.hypot(
          targetCenter.x - headPos.x,
          targetCenter.y - headPos.y
        );
        if (distToFood < 72) {
          tongueExt = (1 - distToFood / 72) * 0.85;
        }
      }

      if (tongueGroupRef.current) {
        if (tongueExt > 0.04) {
          const wiggle = Math.sin(eng.slitherPhase * 5.5) * 1.8 * tongueExt;
          tongueGroupRef.current.setAttribute(
            "opacity",
            Math.min(1, tongueExt * 1.4).toFixed(2)
          );
          tongueGroupRef.current.setAttribute(
            "transform",
            `translate(${(tongueExt * 5.5).toFixed(2)} ${wiggle.toFixed(2)}) scale(${(0.35 + tongueExt * 0.75).toFixed(3)} 1)`
          );
        } else {
          tongueGroupRef.current.setAttribute("opacity", "0");
        }
      }

      // Expressive Dual Eyes: Happy ^ ^ when eating, natural blink otherwise
      const isHappy = eng.biteTimer > 0.04;
      if (openEyeGroupRef.current && happyEyeGroupRef.current) {
        if (isHappy) {
          openEyeGroupRef.current.setAttribute("opacity", "0");
          happyEyeGroupRef.current.setAttribute("opacity", "1");
        } else {
          happyEyeGroupRef.current.setAttribute("opacity", "0");
          openEyeGroupRef.current.setAttribute("opacity", "1");
          let eyeScaleX = 1;
          if (eng.blinkTimer < 0.14) {
            const bp = eng.blinkTimer / 0.14;
            eyeScaleX = Math.max(0.14, Math.abs(bp * 2 - 1));
          }
          openEyeGroupRef.current.setAttribute(
            "transform",
            `translate(7.5 0) scale(${eyeScaleX.toFixed(3)} 1) translate(-7.5 0)`
          );
        }
      }
    };

    renderSnakeGeometry();
    if (reducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const planNextLeg = () => {
      const bodyBlocked = getOccupiedBodyCells(
        eng.trail,
        eng.displayLength,
        eng.headCell,
        eng.prevCell
      );

      // If all technologies were collected, keep gliding naturally on a roam path
      // until respawnTimer finishes (zero abrupt stop or teleport!)
      if (eng.remaining.length === 0) {
        if (eng.respawnTimer <= 0) {
          eng.respawnTimer = 1.6;
        }
        eng.currentTarget = null;
        setActiveTechIndex(null);
        const roamCells = buildRoamPath(eng.headCell, eng.prevCell, bodyBlocked, 3);
        if (roamCells.length > 0) {
          const built = buildFilletedPoints(eng.trail[0], roamCells);
          eng.pathPoints = built.pts;
          eng.pathIndex = 0;
        }
        return;
      }

      const plan = chooseNextPath(
        eng.headCell,
        eng.prevCell,
        eng.remaining,
        eng.preferredTarget,
        bodyBlocked
      );

      if (!plan) {
        // Sweep around an open horizontal/forward loop to clear the body cleanly
        const roamCells = buildRoamPath(eng.headCell, eng.prevCell, bodyBlocked, 3);
        if (roamCells.length > 0) {
          const built = buildFilletedPoints(eng.trail[0], roamCells);
          eng.pathPoints = built.pts;
          eng.pathIndex = 0;
        }
        return;
      }

      const built = buildFilletedPoints(eng.trail[0], plan.path);
      eng.pathPoints = built.pts;
      eng.pathIndex = 0;
      eng.currentTarget = plan.techIndex;
      setActiveTechIndex(plan.techIndex);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Wait patiently at 0/13 until intro finishes AND user scrolls down to the snake section
      if (pausedRef.current || blockedRef.current || !inViewRef.current) {
        eng.slitherPhase += dt * 2.1;
        eng.blinkTimer -= dt;
        if (eng.blinkTimer <= 0) {
          eng.blinkTimer = 3.2 + Math.random() * 2.0;
        }
        renderSnakeGeometry();
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      if (eng.pathPoints.length === 0) {
        planNextLeg();
      }

      eng.slitherPhase += dt * 4.8;
      if (eng.biteTimer > 0) eng.biteTimer = Math.max(0, eng.biteTimer - dt);
      if (eng.tongueTimer > 0) eng.tongueTimer = Math.max(0, eng.tongueTimer - dt);

      eng.blinkTimer -= dt;
      if (eng.blinkTimer <= 0) {
        eng.blinkTimer = 3.0 + Math.random() * 2.2;
      }

      // Smoothly ease snake length so growing and resetting between rounds never snaps
      const desiredLength =
        eng.respawnTimer > 0
          ? BASE_LENGTH
          : BASE_LENGTH + (eng.collectedCount / TECHNOLOGIES.length) * MAX_EXTRA_LENGTH;
      eng.displayLength +=
        (desiredLength - eng.displayLength) * Math.min(1, dt * 3.2);

      // Natural seamless cycle restart while snake keeps gliding!
      if (eng.respawnTimer > 0) {
        eng.respawnTimer -= dt;
        if (eng.respawnTimer <= 0) {
          eng.respawnTimer = 0;
          eng.remaining = TECHNOLOGIES.map((_, idx) => idx);
          eng.collectedCount = 0;
          eng.preferredTarget = null;
          setCollected([]);
          setRemaining([...eng.remaining]);
          setPickupBurst(null);
          planNextLeg();
        }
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
              eng.biteTimer = 0.34;
              eng.tongueTimer = 0.42;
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
          eng.heading = lerpAngle(eng.heading, desiredHeading, Math.min(1, dt * 13));

          budget = 0;
        }
      }

      const maxKeepLen = BASE_LENGTH + MAX_EXTRA_LENGTH + 80;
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
    eng.displayLength = BASE_LENGTH;
    eng.preferredTarget = null;
    eng.currentTarget = null;
    eng.headCell = { ...INITIAL_SNAKE[0] };
    eng.prevCell = { ...INITIAL_SNAKE[1] };
    eng.trail = buildInitialTrail();
    eng.pathPoints = [];
    eng.pathIndex = 0;
    eng.heading = 0;
    eng.respawnTimer = 0;
    eng.biteTimer = 0;
    eng.tongueTimer = 0;
    setCollected([]);
    setRemaining([...eng.remaining]);
    setPickupBurst(null);
    setActiveTechIndex(null);
  }, []);

  const lastCollected =
    collected.length > 0 ? TECHNOLOGIES[collected[collected.length - 1]] : null;

  return (
    <section
      ref={sectionRef}
      id="stack"
      className="scroll-mt-24 border-t border-[var(--border)] py-12 sm:py-16"
      aria-labelledby="tech-title"
    >
      <div className="mb-5 flex flex-col gap-2 sm:mb-6">
        <p className="font-mono-ui text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--rose-mid)]">
          02 · caja de herramientas
        </p>
        <h2
          id="tech-title"
          className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-[var(--matcha-ink)] sm:text-[36px]"
        >
          Herramientas y tecnologías
        </h2>
        <p className="max-w-[600px] text-justify text-[15px] leading-[1.7] text-[var(--muted-text)] sm:text-[16px]">
          Una muestra interactiva de las herramientas y lenguajes con los que trabajo en mis proyectos web y móviles. Cada tecnología recogida aparece con su nombre para identificarla de inmediato.
        </p>
      </div>

      <div className="rounded-[20px] border border-[var(--matcha)] bg-gradient-to-br from-[#fffdfb] via-[#f9fff9] to-[#f1fdf3] p-3 shadow-[0_12px_32px_rgba(28,87,45,0.06)] sm:p-5">
        {/* Toolbar */}
        <div className="mb-3.5 flex flex-wrap items-end justify-between gap-3 sm:mb-4">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <p className="flex items-center gap-2 text-[12px] font-bold text-[var(--forest)] sm:text-[13px]">
              <span
                className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--matcha)] ring-4 ring-[var(--mint-soft)]/70"
                aria-hidden="true"
              />
              Tecnologías recogidas
            </p>
            <div className="flex min-h-[32px] flex-wrap items-center gap-1.5">
              {collected.length === 0 ? (
                <span className="text-[12px] font-medium text-[#4e7457]">
                  Recorriendo el stack...
                </span>
              ) : (
                collected.map((idx) => {
                  const tech = TECHNOLOGIES[idx];
                  return (
                    <span
                      key={tech.name}
                      className="animate-collected-pop inline-flex items-center gap-1.5 rounded-[10px] border border-[#cde8d1] bg-white py-1 pr-2.5 pl-1.5 text-[11.5px] font-semibold text-[var(--plum)] shadow-[0_2px_6px_rgba(28,87,45,0.06)] transition-transform hover:-translate-y-0.5"
                    >
                      <span className="grid h-5 w-5 shrink-0 place-items-center">
                        <TechIcon tech={tech} />
                      </span>
                      <span>{tech.name}</span>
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
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#d1e7d4] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#2b5b39] transition-colors hover:bg-[#f2faf3]"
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
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#d1e7d4] bg-white text-[#2b5b39] transition-colors hover:bg-[#f2faf3]"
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
          className="relative isolate grid aspect-[9/5] w-full grid-cols-9 grid-rows-5 overflow-hidden rounded-[14px] border-2 border-[#b7e2be] bg-[#cef6d3] shadow-[inset_0_3px_12px_rgba(28,87,45,0.08)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.34) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.34) 1px, transparent 1px), radial-gradient(circle at 20% 25%, rgba(196,248,205,0.85), transparent 55%), radial-gradient(circle at 82% 78%, rgba(162,226,174,0.42), transparent 50%)",
            backgroundSize: "11.1111% 20%, 11.1111% 20%, 100% 100%, 100% 100%",
          }}
        >
          {/* 8 Pine tree obstacles */}
          {PINE_POSITIONS.map((pos, i) => (
            <span
              key={`pine-${i}`}
              className="pointer-events-none relative z-[2] grid h-[82%] w-[70%] place-items-center place-self-center"
              style={{ gridColumn: pos.x + 1, gridRow: pos.y + 1 }}
              aria-hidden="true"
            >
              <Image
                src="/images/snake-assets/pine.svg"
                alt=""
                width={120}
                height={120}
                draggable={false}
                className="h-full w-full object-contain drop-shadow-[0_3px_3px_rgba(28,87,45,0.2)]"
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
                className={`animate-food-bob relative z-[3] grid aspect-square w-[68%] cursor-pointer place-items-center place-self-center rounded-[10px] border bg-gradient-to-br from-white to-[#fff2f7] transition-all duration-200 hover:scale-110 sm:w-[64%] sm:rounded-[11px] ${
                  isTarget
                    ? "border-[var(--berry)] shadow-[0_0_0_3px_rgba(252,91,158,0.22),0_4px_10px_rgba(168,28,86,0.18)]"
                    : "border-[#f3bfd2] shadow-[0_3px_7px_rgba(45,27,34,0.1),inset_0_1px_2px_#fff]"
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

          {/* Eaten tile shrink + Golden-Yellow Sparkle Star Burst + Tech Name */}
          {pickupBurst && (
            <>
              <span
                key={`eat-${pickupBurst.id}`}
                className="animate-food-eat pointer-events-none relative z-[4] grid aspect-square w-[64%] place-items-center place-self-center rounded-[11px] border border-[var(--berry)] bg-white"
                style={{
                  gridColumn: pickupBurst.position.x + 1,
                  gridRow: pickupBurst.position.y + 1,
                }}
                aria-hidden="true"
              >
                <TechIcon tech={TECHNOLOGIES[pickupBurst.techIndex]} />
              </span>

              <span
                key={`stars-${pickupBurst.id}`}
                className="pointer-events-none relative z-[7] h-full w-full overflow-visible"
                style={{
                  gridColumn: pickupBurst.position.x + 1,
                  gridRow: pickupBurst.position.y + 1,
                }}
                aria-hidden="true"
              >
                <span className="animate-heart-float font-mono-ui absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--matcha)] bg-white/95 px-2 py-0.5 text-[10px] font-bold text-[var(--forest)] shadow-xs">
                  {TECHNOLOGIES[pickupBurst.techIndex].name}
                </span>
                {STAR_PARTICLES.map((star, idx) => (
                  <svg
                    key={idx}
                    viewBox="0 0 24 24"
                    width={star.size}
                    height={star.size}
                    className="animate-star-burst absolute top-1/2 left-1/2 drop-shadow-[0_1px_2px_rgba(180,120,0,0.35)]"
                    style={
                      {
                        "--sx": star.sx,
                        "--sy": star.sy,
                        animationDelay: star.delay,
                      } as CSSProperties
                    }
                  >
                    {star.fourPoint ? (
                      <path
                        d="M12 1 L14.8 9.2 L23 12 L14.8 14.8 L12 23 L9.2 14.8 L1 12 L9.2 9.2 Z"
                        fill={star.color}
                        stroke="#D99100"
                        strokeWidth="1"
                        strokeLinejoin="round"
                      />
                    ) : (
                      <path
                        d="M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z"
                        fill={star.color}
                        stroke="#D99100"
                        strokeWidth="1"
                        strokeLinejoin="round"
                      />
                    )}
                  </svg>
                ))}
              </span>
            </>
          )}

          {/* Continuous 60fps Slender Organic Kawaii Snake SVG Layer */}
          <svg
            viewBox={`0 0 ${BOARD_W} ${BOARD_H}`}
            className="pointer-events-none absolute inset-0 z-[5] h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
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
            </defs>

            {/* Layer 0: Soft contact shadow */}
            <g transform="translate(0 5)" opacity="0.14">
              <g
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
              <g ref={headShadowGroupRef}>
                <path d={HEAD_OUTER_PATH} fill="#1C572D" />
              </g>
            </g>

            {/* Layer 1: Scaled Rattle Tail */}
            <g ref={tailGroupRef}>
              <image
                href="/images/snake-assets/cola-rattle.svg"
                x="-4"
                y="-11"
                width="32"
                height="22"
                preserveAspectRatio="xMidYMid meet"
              />
            </g>

            {/* Layer 2: Continuous #6D3B3B outline (body + C1 tail + fused symmetrical head) */}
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
            <g ref={headOutlineGroupRef}>
              <path d={HEAD_OUTER_PATH} fill="#6D3B3B" />
            </g>

            {/* Layer 3: Seamless pastel pink inner body + head fill */}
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
            <g ref={headFillGroupRef}>
              <path d={HEAD_INNER_PATH} fill="url(#snake-body-grad)" />
            </g>

            {/* Layer 4: Masked internal body details */}
            <g mask="url(#snake-inner-mask)">
              <path
                ref={bellyPathRef}
                fill="none"
                stroke="#FFF3EF"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.65"
              />
              <g fill="#FDA3B8" opacity="0.82">
                {Array.from({ length: SPOT_COUNT }).map((_, i) => (
                  <ellipse
                    key={`spot-${i}`}
                    ref={(el) => {
                      spotRefs.current[i] = el;
                    }}
                  />
                ))}
              </g>
              <path
                ref={highlightPathRef}
                fill="none"
                stroke="#FFF9F7"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.72"
              />
            </g>

            {/* Layer 5: Symmetrical Top-Down Kawaii Head Details + Animated Tongue */}
            <g ref={headDetailGroupRef}>
              {/* Animated Forked Tongue centered at front snout */}
              <g ref={tongueGroupRef} opacity="0">
                <path
                  d="M 21 0 L 32 0 L 36.5 -3.2 M 32 0 L 36.5 3.2"
                  fill="none"
                  stroke="#D94B6A"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Soft dorsal crown spot & highlight */}
              <ellipse cx="-2" cy="0" rx="4.2" ry="3.2" fill="#FDA3B8" opacity="0.72" />
              <ellipse cx="4" cy="0" rx="6.5" ry="2.2" fill="#FFF9F7" opacity="0.58" />

              {/* Dual rosy cheeks */}
              <ellipse cx="12.5" cy="-8.2" rx="3.4" ry="2.2" fill="#FDA3B8" opacity="0.78" />
              <ellipse cx="12.5" cy="8.2" rx="3.4" ry="2.2" fill="#FDA3B8" opacity="0.78" />

              {/* Symmetrical glossy kawaii eyes (smooth blink) */}
              <g ref={openEyeGroupRef}>
                <ellipse cx="7.5" cy="-6.2" rx="3.4" ry="3.8" fill="#6D3B3B" />
                <circle cx="8.8" cy="-7.2" r="1.35" fill="#FFFFFF" />
                <circle cx="6.2" cy="-5.1" r="0.65" fill="#FFFFFF" />

                <ellipse cx="7.5" cy="6.2" rx="3.4" ry="3.8" fill="#6D3B3B" />
                <circle cx="8.8" cy="5.2" r="1.35" fill="#FFFFFF" />
                <circle cx="6.2" cy="7.3" r="0.65" fill="#FFFFFF" />
              </g>

              {/* Dual happy squint eyes when eating */}
              <g
                ref={happyEyeGroupRef}
                fill="none"
                stroke="#6D3B3B"
                strokeWidth="2.3"
                strokeLinecap="round"
                opacity="0"
              >
                <path d="M 5.5 -8.5 Q 9.5 -6.2 5.5 -3.9" />
                <path d="M 5.5 3.9 Q 9.5 6.2 5.5 8.5" />
              </g>

              {/* Cute symmetrical nostrils */}
              <circle cx="18.2" cy="-2.2" r="1.0" fill="#6D3B3B" />
              <circle cx="18.2" cy="2.2" r="1.0" fill="#6D3B3B" />
            </g>
          </svg>
        </div>
      </div>

      {/* Unified Calm Editorial Stack Ledger with Frame 1 Matcha & Blush */}
      <div className="mt-5 grid grid-cols-1 divide-y divide-[#d9eadc] overflow-hidden rounded-[18px] border border-[#cde6d0] bg-[var(--surface)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {STACK_GROUPS.map((group, idx) => {
          const isGreen = idx % 2 === 0;
          return (
            <article
              key={group.id}
              className="flex flex-col justify-between p-4 sm:border-b sm:border-[#d9eadc] sm:p-5 lg:border-b-0"
            >
              <div>
                <h3
                  className={`font-display text-[17.5px] font-bold leading-snug ${
                    isGreen ? "text-[var(--matcha-ink)]" : "text-[var(--rose-mid)]"
                  }`}
                >
                  {group.title}
                </h3>
                <p className="mt-1 text-justify text-[12px] leading-relaxed text-[var(--muted-text)]">
                  {group.subtitle}
                </p>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`font-mono-ui rounded-md border px-2 py-0.5 text-[10.5px] font-medium text-[var(--plum)] ${
                      isGreen
                        ? "border-[#d4ead8] bg-[#f4fcf5]"
                        : "border-[#f0dae3] bg-[#fff7fa]"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
