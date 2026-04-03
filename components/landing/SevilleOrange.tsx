"use client";

import { useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════
   Procedural 3D ASCII Seville Orange
   ─ True sphere ray-casting
   ─ Citrus peel noise via layered 3D value noise
   ─ Soft upper-left directional lighting
   ─ Natural stem + small curved leaf, rotating as one
   ═══════════════════════════════════════════════════ */

// ─── 3D Value Noise ───

function hash3(ix: number, iy: number, iz: number): number {
  let h = ((ix * 374761393 + iy * 668265263 + iz * 1274126177) | 0);
  h = (((h ^ (h >>> 13)) * 1274126177) | 0);
  return ((h ^ (h >>> 16)) & 0x7fffffff) / 0x7fffffff;
}

function noise3D(x: number, y: number, z: number): number {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  const fx = x - ix, fy = y - iy, fz = z - iz;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const sz = fz * fz * (3 - 2 * fz);

  const n000 = hash3(ix, iy, iz),       n100 = hash3(ix + 1, iy, iz);
  const n010 = hash3(ix, iy + 1, iz),   n110 = hash3(ix + 1, iy + 1, iz);
  const n001 = hash3(ix, iy, iz + 1),   n101 = hash3(ix + 1, iy, iz + 1);
  const n011 = hash3(ix, iy + 1, iz + 1), n111 = hash3(ix + 1, iy + 1, iz + 1);

  const a = n000 + (n100 - n000) * sx;
  const b = n010 + (n110 - n010) * sx;
  const c = n001 + (n101 - n001) * sx;
  const d = n011 + (n111 - n011) * sx;
  const e = a + (b - a) * sy;
  const f = c + (d - c) * sy;
  return e + (f - e) * sz;
}

// ─── Helpers ───

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

// ─── Top detail (stem + leaf) generation ───

type TopPoint = {
  x: number; y: number; z: number;
  nx: number; ny: number; nz: number; // object-space surface normal
  ch: string;
  stem: boolean;                       // true = stem, false = leaf
};

function generateTopDetails(): TopPoint[] {
  const pts: TopPoint[] = [];

  // ── Stem only: taller tapered cylinder, green, linear taper ──
  const stemBot = 0.99;
  const stemTop = 1.48;
  const stemBaseR = 0.10;
  const stemTipR  = 0.018;
  const sStep = 0.008;
  const stemChars = ["#", "%", "*", "#", "=", "#"];

  for (let y = stemBot; y <= stemTop; y += sStep) {
    const t = (y - stemBot) / (stemTop - stemBot);
    const r = lerp(stemBaseR, stemTipR, t);
    for (let x = -r; x <= r; x += sStep) {
      for (let z = -r; z <= r; z += sStep) {
        if (x * x + z * z > r * r) continue;
        const d = Math.sqrt(x * x + z * z);
        const shell = d > r - sStep * 1.5;
        const pnx = shell && d > 0.001 ? x / d : 0;
        const pnz = shell && d > 0.001 ? z / d : 0;
        const pny = shell ? 0.15 : -1;
        const ci = ((Math.floor(y * 200) + Math.floor(d * 80)) % stemChars.length + stemChars.length) % stemChars.length;
        pts.push({ x, y, z, nx: pnx, ny: pny, nz: pnz, ch: stemChars[ci], stem: false });
      }
    }
  }

  return pts;
}

// ─── Component ───

export function SevilleOrange() {
  const cvs = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = cvs.current;
    if (!el) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;

    const FS = 9;
    const CW = FS * 0.585;
    const CH = FS * 1.1;
    const RAMP = ".:;=+*#%@";

    let angle = 0;
    let raf = 0;

    // Normalised light direction — soft upper-left, toward viewer
    const lx = -0.42, ly = -0.58, lz = 0.70;
    const lm = Math.sqrt(lx * lx + ly * ly + lz * lz);
    const Lx = lx / lm, Ly = ly / lm, Lz = lz / lm;

    // Pre-generate stem + leaf points once
    const topDetails = generateTopDetails();

    function fit() {
      const p = el!.parentElement;
      if (!p) return;
      const { width: w, height: h } = p.getBoundingClientRect();
      const dpr = devicePixelRatio || 1;
      el!.width = w * dpr;
      el!.height = h * dpr;
      el!.style.width = w + "px";
      el!.style.height = h + "px";
    }
    fit();
    addEventListener("resize", fit);

    function draw() {
      const dpr = devicePixelRatio || 1;
      const W = el!.width / dpr;
      const H = el!.height / dpr;

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, W, H);
      ctx!.font = `bold ${FS}px monospace`;
      ctx!.textBaseline = "top";

      const cols = Math.floor(W / CW);
      const rows = Math.floor(H / CH);

      // Sphere radius — large, hero-sized
      const rPx = Math.min(W, H) * 0.43;
      const rC = rPx / CW;
      const rR = rPx / CH;
      // Center: nudged down to leave room for stem + leaf above
      const cx = cols * 0.5;
      const cy = rows * 0.5 + rR * 0.10;

      const cosA = Math.cos(angle), sinA = Math.sin(angle);

      // ────── Project stem & leaf overlay ──────
      const over = new Map<number, { ch: string; fg: string; rz: number }>();
      const k = (c: number, r: number) => r * 10000 + c;

      for (const pt of topDetails) {
        // Y-axis rotation — position
        const rx =  pt.x * cosA + pt.z * sinA;
        const rz = -pt.x * sinA + pt.z * cosA;

        // Back-face cull
        if (rz < -0.04) continue;

        const c = Math.round(cx + rx * rC);
        const r = Math.round(cy - pt.y * rR);
        if (c < 0 || c >= cols || r < 0 || r >= rows) continue;

        // Y-axis rotation — surface normal (same transform)
        const rnx =  pt.nx * cosA + pt.nz * sinA;
        const rny =  pt.ny;
        const rnz = -pt.nx * sinA + pt.nz * cosA;

        // Directional lighting (same light as the orange body)
        const diff = Math.max(0, rnx * Lx + rny * Ly + rnz * Lz);
        const bri = 0.22 + 0.78 * diff;

        let fg: string;
        if (pt.stem) {
          // Brownish olive-green
          const pr = lerp(42, 78, bri) | 0;
          const pg = lerp(48, 88, bri) | 0;
          const pb = lerp(20, 40, bri) | 0;
          fg = `rgb(${pr},${pg},${pb})`;
        } else {
          // Fresh green
          const pr = lerp(28, 60, bri) | 0;
          const pg = lerp(52, 125, bri) | 0;
          const pb = lerp(16, 38, bri) | 0;
          fg = `rgb(${pr},${pg},${pb})`;
        }

        const key = k(c, r);
        const existing = over.get(key);
        if (!existing || rz > existing.rz) {
          over.set(key, { ch: pt.ch, fg, rz });
        }
      }

      // ────── Sphere ──────
      for (let row = 0; row < rows; row++) {
        const ny = (row - cy) / rR;
        if (Math.abs(ny) > 1.04) continue;

        for (let col = 0; col < cols; col++) {
          // Overlay (stem / leaf) takes priority
          const kv = k(col, row);
          if (over.has(kv)) {
            const o = over.get(kv)!;
            ctx!.fillStyle = o.fg;
            ctx!.fillText(o.ch, col * CW, row * CH);
            continue;
          }

          const nx = (col - cx) / rC;
          const nyF = ny * 1.035;           // slight oblate
          const r2 = nx * nx + nyF * nyF;
          if (r2 > 1) continue;

          const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));

          // Edge anti-alias
          const edge = 1 - r2;
          ctx!.globalAlpha = edge < 0.045 ? clamp(edge / 0.045, 0.12, 1) : 1;

          // ── Object-space coordinates (unrotate) ──
          const ox = nx * cosA - nz * sinA;
          const oy = ny;
          const oz = nx * sinA + nz * cosA;

          // ── Citrus peel: layered 3D noise ──
          const n1 = noise3D(ox * 3.0 + 42, oy * 3.0 + 17, oz * 3.0 + 8);
          const n2 = noise3D(ox * 10 + 7,   oy * 10 + 23,  oz * 10 + 15);
          const n3 = noise3D(ox * 24 + 13,  oy * 24 + 31,  oz * 24 + 5);
          const n4 = noise3D(ox * 48 + 3,   oy * 48 + 9,   oz * 48 + 21);

          const tex = n1 * 0.20 - n2 * 0.15 + n3 * 0.08 + n4 * 0.04;

          // ── Lighting ──
          const diff = Math.max(0, nx * Lx + ny * Ly + nz * Lz);
          const spec = Math.pow(Math.max(0, nz * 0.83 + ny * -0.26 + nx * -0.16), 20) * 0.09;
          const amb = 0.19;
          const rim = Math.pow(1 - nz, 2.8) * 0.20;

          // Top indentation (calyx) — wider + deeper for visible stem socket
          const navD = Math.sqrt(nx * nx + (ny + 0.93) * (ny + 0.93));
          const nav = navD < 0.16 ? (0.16 - navD) / 0.16 * 0.24 : 0;

          // Bottom navel
          const bnavD = Math.sqrt(nx * nx + (ny - 0.96) * (ny - 0.96));
          const bnav = bnavD < 0.08 ? (0.08 - bnavD) / 0.08 * 0.05 : 0;

          // Latitude variation
          const latVar = (1 - Math.abs(oy)) * 0.04;

          let bri = amb + (1 - amb) * diff * 0.82 + spec + tex - rim - nav - bnav + latVar;
          bri = clamp(bri, 0.04, 0.96);

          // ── Color: warm citrus palette ──
          let cr: number, cg: number, cb: number;

          // Calyx green tint near stem socket
          const calyxT = navD < 0.22 ? clamp((0.22 - navD) / 0.14, 0, 0.30) : 0;

          if (bri > 0.68) {
            const t = (bri - 0.68) / 0.28;
            cr = lerp(218, 245, t);
            cg = lerp(140, 182, t);
            cb = lerp(38, 72, t);
          } else if (bri > 0.30) {
            const t = (bri - 0.30) / 0.38;
            cr = lerp(178, 218, t);
            cg = lerp(76, 140, t);
            cb = lerp(14, 38, t);
          } else {
            const t = bri / 0.30;
            cr = lerp(82, 178, t);
            cg = lerp(30, 76, t);
            cb = lerp(6, 14, t);
          }

          // Subtle green shift near calyx
          if (calyxT > 0) {
            cr = lerp(cr, cr * 0.58, calyxT);
            cg = lerp(cg, Math.min(255, cg * 1.18), calyxT);
            cb = lerp(cb, cb * 0.65, calyxT);
          }

          // Texture-driven color mottling
          cr = clamp(cr + (n1 - 0.5) * 18, 0, 255);
          cg = clamp(cg + (n1 - 0.5) * 8, 0, 255);
          cb = clamp(cb + (n2 - 0.5) * -5, 0, 255);

          // ── Character selection ──
          let ch = RAMP[clamp(Math.floor(bri * RAMP.length * 0.99), 0, RAMP.length - 1)];

          if (n2 > 0.58 && bri > 0.22 && bri < 0.76) ch = "o";
          else if (n3 > 0.64 && bri > 0.28) ch = "\u00B7";
          else if (n4 > 0.68 && n2 < 0.36) ch = ":";
          else if (n1 > 0.7 && n3 < 0.35 && bri > 0.4) ch = "O";

          ctx!.fillStyle = `rgb(${cr | 0},${cg | 0},${cb | 0})`;
          ctx!.fillText(ch, col * CW, row * CH);
        }
      }

      ctx!.globalAlpha = 1;
      angle += 0.003;
      raf = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", fit);
    };
  }, []);

  return (
    <canvas
      ref={cvs}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 2,
        pointerEvents: "none",
      }}
      aria-label="Naranja de Sevilla rotando en arte ASCII"
    />
  );
}
