// Hess–Smith panel method, ported from Salma's page (itself a port of her MATLAB code):
// constant-strength source panels plus one uniform vortex, closed with the Kutta condition.
// Ground effect uses a mirror-image airfoil.
type Pt = [number, number];

/** NACA 4-digit coordinates, cosine-spaced, ordered TE → lower → LE → upper → TE. */
export function naca(code: string, n: number): Pt[] {
  const m = +code[0] / 100, p = +code[1] / 10, t = +code.slice(2) / 100;
  const up: Pt[] = [], lo: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const b = (Math.PI * i) / n, x = (1 - Math.cos(b)) / 2;
    const yt = 5 * t * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4);
    let yc = 0, dy = 0;
    if (m > 0) {
      if (x < p) { yc = (m / p / p) * (2 * p * x - x * x); dy = ((2 * m) / p / p) * (p - x); }
      else { yc = (m / (1 - p) ** 2) * (1 - 2 * p + 2 * p * x - x * x); dy = ((2 * m) / (1 - p) ** 2) * (p - x); }
    }
    const th = Math.atan(dy);
    up.push([x - yt * Math.sin(th), yc + yt * Math.cos(th)]);
    lo.push([x + yt * Math.sin(th), yc - yt * Math.cos(th)]);
  }
  const pts: Pt[] = [];
  for (let i = n; i >= 0; i--) pts.push(lo[i]);
  for (let i = 1; i <= n; i++) pts.push(up[i]);
  pts[pts.length - 1] = [pts[0][0], pts[0][1]];
  return pts;
}

/** Velocity at P induced by a unit source and a unit vortex on panel a→b (global coordinates). */
function panelV(P: Pt, a: Pt, b: Pt) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / L, ty = (b[1] - a[1]) / L, nx = -ty, ny = tx;
  const dx = P[0] - a[0], dy = P[1] - a[1], x = dx * tx + dy * ty, y = dx * nx + dy * ny;
  const r1 = Math.hypot(x, y), r2 = Math.hypot(x - L, y);
  let th = Math.atan2(y, x - L) - Math.atan2(y, x);
  if (Math.abs(y) < 1e-12 && x > 0 && x < L) th = Math.PI;
  else { if (th > Math.PI) th -= 2 * Math.PI; if (th < -Math.PI) th += 2 * Math.PI; }
  const ln = Math.log(r1 / r2) / (2 * Math.PI), t = th / (2 * Math.PI);
  return { s: [ln * tx + t * nx, ln * ty + t * ny] as Pt, v: [t * tx - ln * nx, t * ty - ln * ny] as Pt };
}

/** Gaussian elimination with partial pivoting. */
function solve(A: number[][], b: number[]) {
  const n = b.length;
  for (let k = 0; k < n; k++) {
    let p = k;
    for (let i = k + 1; i < n; i++) if (Math.abs(A[i][k]) > Math.abs(A[p][k])) p = i;
    [A[k], A[p]] = [A[p], A[k]]; [b[k], b[p]] = [b[p], b[k]];
    for (let i = k + 1; i < n; i++) {
      const f = A[i][k] / A[k][k];
      if (!f) continue;
      for (let j = k; j < n; j++) A[i][j] -= f * A[k][j];
      b[i] -= f * b[k];
    }
  }
  const x = new Array<number>(n);
  for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let j = i + 1; j < n; j++) s -= A[i][j] * x[j]; x[i] = s / A[i][i]; }
  return x;
}

export type PanelResult = { pts: Pt[]; cp: Pt[]; Cp: number[]; cl: number; N: number };

/** h = quarter-chord height above the ground in chords; 0 = free air. */
export function hessSmith(code: string, alphaDeg: number, h: number, n = 50): PanelResult {
  const a = (alphaDeg * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
  const pts = naca(code, n).map(([x, y]): Pt => { const X = x - 0.25; return [0.25 + X * ca + y * sa, -X * sa + y * ca + (h || 0)]; });
  const N = pts.length - 1, cp: Pt[] = [], t: Pt[] = [], nn: Pt[] = [], L: number[] = [];
  for (let i = 0; i < N; i++) {
    const A = pts[i], B = pts[i + 1], l = Math.hypot(B[0] - A[0], B[1] - A[1]);
    L.push(l); t.push([(B[0] - A[0]) / l, (B[1] - A[1]) / l]); nn.push([-(B[1] - A[1]) / l, (B[0] - A[0]) / l]);
    cp.push([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]);
  }
  const infl = (i: number, j: number) => {
    const r = panelV(cp[i], pts[j], pts[j + 1]);
    if (h) {
      const m = panelV([cp[i][0], -cp[i][1]], pts[j], pts[j + 1]);
      r.s = [r.s[0] + m.s[0], r.s[1] - m.s[1]]; r.v = [r.v[0] + m.v[0], r.v[1] - m.v[1]];
    }
    return r;
  };
  const S: Pt[][] = [], V: Pt[][] = [];
  for (let i = 0; i < N; i++) { S.push([]); V.push([]); for (let j = 0; j < N; j++) { const r = infl(i, j); S[i].push(r.s); V[i].push(r.v); } }
  const dot = (u: Pt, w: Pt) => u[0] * w[0] + u[1] * w[1], U: Pt = [1, 0];
  const A: number[][] = [], b: number[] = [];
  for (let i = 0; i < N; i++) {
    const row: number[] = []; let vv = 0;
    for (let j = 0; j < N; j++) { row.push(dot(S[i][j], nn[i])); vv += dot(V[i][j], nn[i]); }
    row.push(vv); A.push(row); b.push(-dot(U, nn[i]));
  }
  const kr: number[] = []; let kv = 0;
  for (let j = 0; j < N; j++) { kr.push(dot(S[0][j], t[0]) + dot(S[N - 1][j], t[N - 1])); kv += dot(V[0][j], t[0]) + dot(V[N - 1][j], t[N - 1]); }
  kr.push(kv); A.push(kr); b.push(-dot(U, t[0]) - dot(U, t[N - 1]));
  const x = solve(A, b), q = x.slice(0, N), g = x[N];
  const Cp: number[] = []; let cl = 0;
  for (let i = 0; i < N; i++) {
    let vt = dot(U, t[i]);
    for (let j = 0; j < N; j++) vt += q[j] * dot(S[i][j], t[i]) + g * dot(V[i][j], t[i]);
    const c = 1 - vt * vt; Cp.push(c); cl += -c * nn[i][1] * L[i];
  }
  return { pts, cp, Cp, cl, N };
}
