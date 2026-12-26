export type TextureKey = "projects" | "campus" | "verso" | "cv";
interface Texture {
  width: number;
  height: number;
  profileEnd: number;
  colors: Uint32Array<ArrayBuffer>;
}

export type Pose = [
  x: number, y: number, width: number, height: number, turn: number,
  transfer: boolean, lift: number, progress?: number,
];

// A two-sided mesh with a continuous depth buffer. Sharing vertices and using
// pixel centres for both half-open edges prevents slits along the folds.
const cols = 42,
  rows = 20,
  { sin, cos, PI, min, max, ceil } = Math;
export function createSheet() {
  const textures = new Map<TextureKey, Texture>();
  const points = Array.from({ length: (cols + 1) * (rows + 1) }, (_, i) => ({
    u: (i % (cols + 1)) / cols,
    v: Math.floor(i / (cols + 1)) / rows,
    x: 0,
    y: 0,
    z: 0,
    light: 1,
    sx: 0,
    sy: 0,
  }));
  type Vertex = (typeof points)[number];
  const maskPath = new Float32Array((rows + 1) * 4);
  let W: number, H: number, ratio: number, pixels: Uint32Array<ArrayBuffer>, depth: Float32Array;
  let front: Texture, back: Texture, print: Texture, press: boolean, ink: number, mask: number;
  function upload(key: TextureKey, tex: ImageData, profileEnd = 0) {
    const { width, height, data } = tex;
    textures.set(key, { width, height, profileEnd, colors: new Uint32Array(data.buffer) });
  }
  function texture(key: TextureKey) {
    const value = textures.get(key);
    if (!value) throw new Error("Missing sheet texture: " + key);
    return value;
  }
  function bind(
    a: TextureKey, b: TextureKey, c: TextureKey,
    innerWidth: number, innerHeight: number, devicePixelRatio: number,
  ) {
    front = texture(a);
    back = texture(b);
    print = texture(c);
    ratio = min(devicePixelRatio, 1.33, 1060 / innerWidth, 800 / innerHeight);
    const w = ceil(innerWidth * ratio),
      h = ceil(innerHeight * ratio);
    if (w === W && h === H) return;
    W = w;
    H = h;
    depth = new Float32Array(W * H);
  }
  // An affine UV approximation per small triangle, with smooth vertex lighting.
  // The reverse has its own opaque ink and paper. Never blend through the leaf.
  function triangle(a: Vertex, b: Vertex, c: Vertex) {
    const area = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    if (Math.abs(area) < 0.001) return;
    const verso = area < 0;
    // Texture, height and lighting are affine within a triangle. Reuse
    // the same horizontal gradients for all scanlines on both faces.
    const ab = (b.y - a.y) / area,
      ac = (c.y - a.y) / area;
    const du = (b.u - a.u) * ac - (c.u - a.u) * ab,
      dv = (b.v - a.v) * ac - (c.v - a.v) * ab,
      dz = (b.z - a.z) * ac - (c.z - a.z) * ab,
      df = (b.light - a.light) * ac - (c.light - a.light) * ab;
    if (a.y > b.y) {
      const t = b;
      b = a;
      a = t;
    }
    if (b.y > c.y) {
      const t = c;
      c = b;
      b = t;
    }
    if (a.y > b.y) {
      const t = b;
      b = a;
      a = t;
    }
    const finish = min(H, ceil(c.y - 0.5));
    const high = c.y - a.y;
    for (let j = max(0, ceil(a.y - 0.5)); j < finish; j++) {
      const y = j + 0.5,
        upper = y < b.y,
        l = upper ? a : b,
        r = upper ? b : c;
      const t = (y - a.y) / high,
        s = (y - l.y) / (r.y - l.y);
      const left = a.x + (c.x - a.x) * t,
        right = l.x + (r.x - l.x) * s;
      const start = max(0, ceil(min(left, right) - 0.5)),
        end = min(W, ceil(max(left, right) - 0.5));
      if (end <= start) continue;
      const d = start + 0.5 - left;
      let u = a.u + (c.u - a.u) * t,
        v = a.v + (c.v - a.v) * t,
        z = a.z + (c.z - a.z) * t,
        f = a.light + (c.light - a.light) * t;
      u += d * du;
      v += d * dv;
      z += d * dz;
      f += d * df;
      for (
        let i = j * W + start, last = j * W + end;
        i < last;
        i++, u += du, v += dv, z += dz, f += df
      ) {
        if (z <= depth[i]) continue;
        depth[i] = z;
        const seam = press ? ink - v * 0.82 - u * 0.095 : -2;
        const tex = press && seam > 0 ? print : verso ? back : front;
        const x = min(tex.width - 1, ((verso ? 1 - u : u) * tex.width) | 0);
        const y = min(tex.height - 1, (v * tex.height) | 0);
        let color = tex.colors[x + y * tex.width];
        if (Math.abs(seam) < 0.038 || (press && seam > 0 && v < mask)) color = 0xfffafcff;
        const luma = min(256, max(0, f)) | 0;
        // The warm thickness of the cut edge remains visible at grazing angles.
        if (u > 0.9981 || v < 0.0013 || v > 0.9987) color = 0xffb7c1ca;
        pixels[i] =
          0xff000000 |
          ((((color & 0xff00ff) * luma) >>> 8) & 0xff00ff) |
          ((((color & 0x00ff00) * luma) >>> 8) & 0x00ff00);
      }
    }
  }
  function render(buffer: ArrayBuffer | null, [x, y, w, h, t, transfer, lift, progress = 0]: Pose) {
    if (buffer?.byteLength === W * H * 4) pixels = new Uint32Array(buffer);
    if (!pixels || pixels.length !== W * H) pixels = new Uint32Array(W * H);
    mask = print.profileEnd * Math.max(0, Math.min(1, (0.769 - progress) * 15));
    press = transfer;
    ink = t * 2.38 - 0.7;
    const lens = max(850, w * 4.28),
      cx = x + (press ? w * 0.5 : 0),
      cy = y + min(h * 0.47, w * 0.54),
      step = w / cols;
    pixels.fill(0);
    depth.fill(-10000);

    let n = 0;
    for (let j = 0; j <= rows; j++) {
      const v = j / rows;
      // The pull propagates diagonally. Angle integration preserves the length
      // of each row and locks the punched edge to the spine until release.
      const a = t + 0.17 * (0.57 - v) * sin(PI * t);
      let X = 0,
        Z = 0;
      for (let i = 0; i <= cols; i++) {
        const p = points[n++],
          u = p.u;
        const theta = press
          ? lift * (0.87 * cos(4.45 * u - 1.18) + 0.28 * (v - 0.36))
          : PI * a + sin(PI * a) * 1.78 * (u - 0.46);
        const height = Z + (press ? lift * w * 0.175 : 0);
        const yy = y + v * h + lift * (press ? -17 : 14) * u * u * (v - 0.72);
        const perspective = lens / (lens - height);
        p.x = (cx + (x + X - cx) * perspective) * ratio;
        p.y = (cy + (yy - cy) * perspective) * ratio;
        p.z = height;
        p.sx = (x + X + height * 0.24) * ratio;
        p.sy = (yy + height * 0.17 + 3) * ratio;
        const facing = cos(theta),
          slope = sin(theta);
        const light = 0.72 + 0.25 * Math.abs(facing) + 0.29 * slope * facing + 0.028 * (1 - v);
        const gutter = (0.12 + 0.16 * lift) * max(0, 1 - u * 16) ** 2 * (press ? max(0, 1 - t * 3) : 1);
        p.light = 256 * (1 + lift * (light - 1) - gutter);
        X += step * facing;
        Z += step * slope;
      }
      {
        // Project the full silhouette, including overhangs, onto a soft mask.
        const last = n - 1;
        let left = Infinity,
          right = -Infinity,
          top = 0,
          bottom = 0;
        for (let k = last - cols; k <= last; k++) {
          const p = points[k];
          if (p.sx < left) {
            left = p.sx;
            top = p.sy;
          }
          if (p.sx > right) {
            right = p.sx;
            bottom = p.sy;
          }
        }
        maskPath[j * 2] = right;
        maskPath[j * 2 + 1] = bottom;
        const at = maskPath.length - j * 2 - 2;
        maskPath[at] = left;
        maskPath[at + 1] = top;
      }
    }
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const a = j * (cols + 1) + i,
          b = a + cols + 1;
        triangle(points[a], points[a + 1], points[b]);
        triangle(points[b], points[a + 1], points[b + 1]);
      }
    return { buffer: pixels.buffer, width: W, height: H, maskPath, lift };
  }
  return { upload, bind, render };
}

export type Sheet = ReturnType<typeof createSheet>;
export type Frame = ReturnType<Sheet["render"]>;
