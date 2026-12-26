// Three swept sections share a parameterization. Each section is one project
// field, including in the closed knot. The exploded pieces are reading aids.
export interface ModelView {
  phase: number;
  tilt: number;
  shape: number;
  explode: number;
  clock: number;
  travel: number;
  active: 0 | 1 | 2;
  project: number;
  lenses: [brief: number, constraint: number, outcome: number];
  heading: number;
  queue: { stalled: boolean; progress: number } | null;
}

const { PI, sin, cos, abs, sqrt, min, max, ceil } = Math,
  tau = PI * 2;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const clamp = (t: number) => min(1, max(0, t));
// A small reflection atlas sampled by the projected vertex normals. Two
// long studio lights and a sharp edge light travel over the curved surface.
function materials(palette: [red: number, green: number, blue: number][]) {
  // All four finishes share the same reflections. Evaluate each normal once.
  const tables = palette.map(() => new Uint32Array(256 * 256));
  const bell = (x: number) => Math.exp(-x * x);
  for (let i = 0; i < 65536; i++) {
    const x = ((i % 256) - 127) / 127,
      y = ((i >> 8) - 127) / 127,
      z = sqrt(max(0, 1 - x * x - y * y));
    const u = 2 * x * z,
      v = 2 * y * z;
    const edge = (1 - z) ** 3;
    const band = bell((v + 0.59 - 0.24 * u) * 5.4);
    const bounce = bell((v - 0.64 + 0.15 * u) * 6.4);
    const key = bell((v + 0.49 - 0.24 * u) * 18) * 0.76 + bell((u - 0.72) * 11) * 0.48;
    const light = 0.15 + 0.31 * z + 0.56 * band + 0.48 * bounce + 0.31 * edge + 0.12 * max(0, -x);
    const spec = key + 0.55 * edge + 0.12 * band + 0.18 * bell((u + 0.54 - 0.19 * v) * 8);
    const channel = (c: number, k: number) => min(255, max(0, c * light + spec * k)) | 0;
    for (let j = 0; j < palette.length; j++) {
      const rgb = palette[j];
      tables[j][i] =
        0xff000000 | channel(rgb[0], 226) | (channel(rgb[1], 252) << 8) | (channel(rgb[2], 255) << 16);
    }
  }
  return tables;
}
const colors = materials([
  [172, 245, 41],
  [92, 124, 103],
  [180, 200, 186],
  [52, 234, 198],
]);
// A small table avoids filtering each projected groove from scratch.
// Rows encode foreshortening, columns are positions across one machined span.
const grooves = new Uint8Array(32 * 256);
for (let row = 0; row < 32; row++) {
  const grazing = row / 31;
  for (let i = 0; i < 256; i++) {
    const rim = max(0, 1 - abs(i / 256 - 0.925) * 5.7);
    grooves[row * 256 + i] = Math.round(255 * (1 - 0.72 * (1 - grazing) * rim - 0.105 * grazing));
  }
}
export function createModel(ctx: CanvasRenderingContext2D, compact: boolean) {
  const canvas = ctx.canvas,
    steps = compact ? 48 : 66,
    sides = compact ? 12 : 16;
  const vertex = () => ({ x: 0, y: 0, z: 0, nx: 0, ny: 0, u: 0 });
  type Vertex = ReturnType<typeof vertex>;
  const cross = Array.from({ length: sides + 1 }, (_, i) => {
    const a = cos((i * tau) / sides),
      b = sin((i * tau) / sides);
    return { a, b, c: Math.sign(a) * abs(a) ** 0.47, d: Math.sign(b) * abs(b) ** 0.47 };
  });
  const vertices = Array.from({ length: (steps + 1) * (sides + 1) }, vertex);
  const centers = Array.from({ length: steps + 3 }, vertex);
  const anchors = [vertex(), vertex(), vertex()];
  const center = [vertex(), vertex(), vertex()];
  let W = 0,
    H = 0,
    frame: ImageData,
    rgba: Uint32Array,
    depth: Float32Array,
    ids: Uint8Array,
    part: number;
  // Adjacent triangles share edges. Resolve occlusion in camera space, including
  // when the three arcs pass one another in the middle of the unfolding pose.
  function raster(a: Vertex, b: Vertex, c: Vertex, atlas: Uint32Array, glints: Uint32Array, light: number) {
    // Cull the inner wall before scan conversion.
    const area = (b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y);
    if (area <= 0) return;
    // The horizontal gradients are constant across a projected triangle.
    // Compute them once, even when the face spans many scanlines.
    const ab = (b.y - a.y) / area,
      ac = (c.y - a.y) / area;
    const dz = (b.z - a.z) * ac - (c.z - a.z) * ab,
      dx = (b.nx - a.nx) * ac - (c.nx - a.nx) * ab,
      dy = (b.ny - a.ny) * ac - (c.ny - a.ny) * ab,
      du = (b.u - a.u) * ac - (c.u - a.u) * ab;
    const filter = min(31, (abs(du) * 90) | 0) << 8;
    const edge = filter < 26 * 256 ? glints : atlas;
    if (a.y > b.y) {
      const tmp = a;
      a = b;
      b = tmp;
    }
    if (b.y > c.y) {
      const tmp = b;
      b = c;
      c = tmp;
    }
    if (a.y > b.y) {
      const tmp = a;
      a = b;
      b = tmp;
    }
    const end = min(H, ceil(c.y - 0.5));
    for (let row = max(0, ceil(a.y - 0.5)); row < end; row++) {
      const y = row + 0.5,
        upper = y < b.y,
        l = upper ? a : b,
        r = upper ? b : c;
      const s = (y - a.y) / (c.y - a.y),
        t = (y - l.y) / (r.y - l.y);
      const x1 = a.x + (c.x - a.x) * s,
        x2 = l.x + (r.x - l.x) * t;
      const i = max(0, ceil(min(x1, x2) - 0.5)),
        j = min(W, ceil(max(x1, x2) - 0.5));
      if (i >= j) continue;
      const off = i + 0.5 - x1;
      let z = a.z + (c.z - a.z) * s,
        nx = a.nx + (c.nx - a.nx) * s,
        ny = a.ny + (c.ny - a.ny) * s,
        u = a.u + (c.u - a.u) * s;
      z += dz * off;
      nx += dx * off;
      ny += dy * off;
      u += du * off;
      for (
        let k = row * W + i, last = row * W + j;
        k < last;
        k++, nx += dx, ny += dy, u += du, z += dz
      ) {
        if (z <= depth[k]) continue;
        depth[k] = z;
        ids[k] = part;
        const phase = (u * 256) & 255;
        const value = (phase < 22 ? edge : atlas)[(nx | 0) + ((ny | 0) << 8)];
        const intensity = (light * grooves[filter + phase]) >>> 8;
        rgba[k] =
          0xff000000 |
          ((((value & 0xff00ff) * intensity) >>> 8) & 0xff00ff) |
          ((((value & 0xff00) * intensity) >>> 8) & 0xff00);
      }
    }
  }
  function line(ax: number, ay: number, bx: number, by: number) {
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
  }
  const model = (view: ModelView) => {
    if (!canvas.width || !canvas.height) return;
    if (canvas.width !== W || canvas.height !== H) {
      W = canvas.width;
      H = canvas.height;
      frame = ctx.createImageData(W, H);
      rgba = new Uint32Array(frame.data.buffer);
      depth = new Float32Array(W * H);
      ids = new Uint8Array(W * H);
    }
    rgba.fill(0);
    ids.fill(0);
    depth.fill(-100);
    const { phase, clock, shape, lenses, travel } = view;
    const e = ease(view.explode),
      arc = sin(PI * e);
    const zoom = mix(min(W * 0.133, H * 0.132), min(W * 0.117, H * 0.134), e) * (1 - 0.065 * arc);
    const cx = W * mix(0.51, compact ? 0.351 : 0.405, e),
      cy = H * mix(0.48, compact ? 0.535 : 0.502, e);
    const roll = phase + 0.42 + 0.73 * arc;
    const tilt =
      mix(
        view.tilt,
        0.295 + sin(view.heading) * 0.035 + 0.096 * travel + 0.26 * (view.tilt - 0.345),
        e,
      ) -
      0.13 * arc;
    const ct = cos(tilt),
      st = sin(tilt);
    // Open room for both edges of the middle ring. The same damped weights
    // drive labels, the iris and spacing during a reversal or a direct pick.
    const separation = 1.67 + 0.31 * lenses[1] + 0.15 * lenses[2] - 0.68 * travel;
    for (let k = 0; k < 3; k++) {
      part = k + 1;
      const selected = lenses[k];
      // Draw the selected section out of the spindle, then open its jaws.
      // The individual ring weights also support a direct jump from 1 to 3.
      const rack = ease(clamp((e - 0.5) * 2)) * (1 - 0.72 * travel);
      const lens = selected * rack;
      const iris = ease(clamp((lens - 0.16) / 0.84));
      // Close the shared seam continuously before pulling apart the six-span segments.
      const seal = ease(clamp(iris / 0.17));
      const aperture = 1.36 * ease(clamp((iris - 0.17) / 0.83));
      const radius =
        [1.96, 1.75, 2.08][k] +
        0.135 * sin(view.heading * 3 + k) +
        iris * (k === 1 ? 0.36 : 0.16) -
        0.18 * rack * (1 - selected);
      const progress = clamp(e + arc * (1 - k) * 0.083);
      // Unwind in polar coordinates. Interpolating between Cartesian points
      // makes opposed arcs cross the axis and disappear during the reveal.
      const pitch =
        tilt +
        PI * 0.5 * progress +
        0.17 * arc * (1 - k) +
        (0.145 + 0.117 * Number(k === 1)) * lens -
        0.057 * rack * (1 - selected);
      const pc = cos(pitch),
        ps = sin(pitch);
      const scallops = 3 + k;
      const reach = e * 0.094 * (0.5 + 0.5 * sin(view.heading * 2 + k));
      const shift = (k - 1) * separation - (k - 1) * 0.32 * lens + 0.12 * travel * cos(k * 2.1);
      for (let i = -1; i <= steps + 1; i++) {
        // Leave a real gap every sixth span. Cap both cuts below.
        const jaw = Math.floor(i / 6),
          stride = (i + 6) % 6;
        const u = (i + (seal * stride) / 5 + aperture * (0.5 - stride / 5)) / steps;
        const q = (tau * (u + k)) / 3;
        const loop = tau * u + phase + view.heading + 0.7 * arc - PI * 0.5;
        const one = mix(q * 2 - PI * 0.5 + roll, loop + (4 * PI * k) / 3, progress);
        const two = mix(q - PI * 0.5 + roll, loop + (2 * PI * k) / 3, progress);
        const ring =
          radius +
          reach * cos(scallops * tau * u) +
          0.07 * (aperture / 1.36) * cos(jaw * 2.1 + clock * 0.0023);
        const r = mix(2.025 + 0.81 * cos(q * 3), ring, progress);
        const w = mix(2.34 + 0.15 * cos(q * 4), ring, progress);
        const x = mix(r * cos(one), w * cos(two), shape);
        const y = mix(r * sin(one), w * sin(two), shape);
        const z = mix(1.08 * sin(3 * q), 1.14 * sin(4 * q), shape) * (1 - progress);
        const p = centers[i + 1];
        p.x = x;
        p.y = y * pc - z * ps + shift * progress * ct;
        p.z = z * pc + y * ps + shift * progress * st + 1.02 * lens - 0.54 * rack * (1 - selected);
      }
      let right = -Infinity,
        best = -100;
      const R = (1 + 0.12 * iris) * mix(0.648, [0.32, 0.53, 0.59][k], e) * (1 - 0.34 * arc);
      const thickness = (1 + 0.2 * iris) * mix(0.648, [0.225, 0.34, 0.145][k], e) * (1 - 0.34 * arc);
      for (let i = 0; i <= steps; i++) {
        const pos = centers[i + 1],
          prev = centers[i],
          next = centers[i + 2];
        let tx = next.x - prev.x,
          ty = next.y - prev.y,
          tz = next.z - prev.z;
        const len = 1 / sqrt(tx * tx + ty * ty + tz * tz + 0.000001);
        tx *= len;
        ty *= len;
        tz *= len;
        // The reference normal follows the same camera as the centreline.
        const upY = -ps,
          upZ = pc;
        let ax = ty * upZ - tz * upY,
          ay = -tx * upZ,
          az = tx * upY;
        const unit = 1 / sqrt(ax * ax + ay * ay + az * az + 0.000001);
        ax *= unit;
        ay *= unit;
        az *= unit;
        const bx = ty * az - tz * ay,
          by = tz * ax - tx * az,
          bz = tx * ay - ty * ax;
        const groove =
          (i % 6 === 0 ? 0.969 : 1) * (1 - 0.15 * e * (i % steps < 4 ? sin((PI * (i % steps)) / 4) : 0));
        for (let j = 0; j <= sides; j++) {
          const { a: la, b: lb, c, d } = cross[j];
          // Rounded bevels become broad machined faces as the rings separate.
          const du = mix(la, c, e);
          const dv = mix(lb, d, e);
          const A = R * du * groove,
            B = thickness * dv * groove;
          const z = pos.z + az * A + bz * B;
          const perspective = (zoom * 11) / (11 - z * 0.58);
          const pt = vertices[i * (sides + 1) + j];
          pt.x = cx + (pos.x + ax * A + bx * B) * perspective;
          pt.y = cy + (pos.y + ay * A + by * B) * perspective;
          pt.z = z;
          const na = (la * (1 - e + e * la * la)) / R,
            nb = (lb * (1 - e + e * lb * lb)) / thickness;
          const nn = 124 / sqrt(na * na + nb * nb + 0.00001);
          pt.nx = 127 + (ax * na + bx * nb) * nn;
          pt.ny = 127 + (ay * na + by * nb) * nn;
          pt.u = i;
          if (pt.x > right) {
            right = pt.x;
            anchors[k].x = pt.x;
            anchors[k].y = pt.y;
          }
          if (z > best) {
            best = z;
            center[k].x = pt.x;
            center[k].y = pt.y;
          }
        }
      }
      // Polished end faces only show while the arcs are separating.
      if (e > 0 && e < 1) {
        for (const i of [0, steps]) {
          const edge = i * (sides + 1);
          for (let j = 1; j < sides - 1; j++) {
            const b = edge + j;
            raster(
              vertices[edge],
              vertices[b + (i ? 0 : 1)],
              vertices[b + (i ? 1 : 0)],
              colors[1],
              colors[2],
              181,
            );
          }
        }
      }
      const illuminated = k === view.active;
      for (let i = 0; i < steps; i++) {
        const shimmer = (0.5 + 0.5 * cos((i / steps) * tau - clock * 0.00185)) ** 11;
        if (seal === 1 && i % 6 === 5) {
          for (let end = 0; end <= 1; end++) {
            const edge = (i + end) * (sides + 1);
            for (let j = 1; j < sides - 1; j++)
              raster(
                vertices[edge],
                vertices[edge + j + end],
                vertices[edge + j + 1 - end],
                colors[1],
                colors[2],
                end ? 112 : 174,
              );
          }
          continue;
        }
        const shade = clamp(
          0.8 + centers[i + 1].z * 0.094 + 0.125 * shimmer + 0.13 * lens - 0.265 * rack * (1 - selected),
        );
        const shine = colors[(i + k * 7) % 13 === 0 ? 3 : 2];
        for (let j = 0; j < sides; j++) {
          const a = i * (sides + 1) + j,
            b = a + sides + 1;
          const rail = j === 0 || j === sides / 2;
          const band = j % sides < 2 || j >= sides - 2;
          let materialId = k === 1 ? 1 : 0;
          if (rail) materialId = 2;
          if (band && !rail) materialId = 1;
          if (k === 1 && j % sides < sides * 0.44 && j > 2) materialId = 2;
          if (k === 1 && j === sides - 2) materialId = 0;
          if (e > (i / steps) * 0.68 + 0.2)
            materialId = rail ? 2 : illuminated ? (band ? 3 : 0) : band ? 2 : 1;
          if (e > 0.75 && i < 4) materialId = i === 2 ? 2 : 3;
          if (iris > 0.06 && illuminated) {
            if (!band && i % 6 === 0) materialId = 1;
            if (j === sides - 1 && i % 6 === 1) materialId = 2;
            if (j === 0) materialId = 3;
          }
          const color = colors[materialId],
            brightness = (shade * 255) | 0;
          raster(vertices[a], vertices[a + 1], vertices[b], color, shine, brightness);
          raster(vertices[a + 1], vertices[b + 1], vertices[b], color, shine, brightness);
        }
      }
    }
    ctx.putImageData(frame, 0, 0);
    if (e <= 0.025) return;
    ctx.save();
    ctx.globalAlpha = clamp((e - 0.45) * 2.6);
    // The line ends follow actual projected rim points as the view turns.
    ctx.lineWidth = max(1.15, W / 780);
    for (let k = 0; k < 3; k++) {
      const pt = anchors[k],
        color = k === view.active ? "#c9ff62" : "#aabdb6";
      const y = H * (0.5 + (k - 1) * 0.254);
      ctx.strokeStyle = ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 3.3, 0, tau);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(pt.x + W * 0.018, pt.y);
      ctx.lineTo(max(pt.x + W * 0.024, W * (compact ? 0.7 : 0.786)), y);
      ctx.lineTo(W * 0.89, y);
      ctx.stroke();
    }
    // Project an engraved index just inside each opened section. The depth
    // buffer occludes its far side without another mesh pass.
    ctx.globalCompositeOperation = "destination-over";
    const selected = view.active;
    const lock = ease(clamp((e - 0.64) / 0.36)) * lenses[selected] * (1 - travel);
    if (lock > 0.01) {
      const anchor = (selected - 1) * (separation - 0.32),
        ry = 0.33 + 0.16 * Number(selected === 1);
      const y = cy + anchor * ct * zoom;
      ctx.save();
      ctx.translate(cx, y);
      ctx.scale(zoom, zoom * ry);
      ctx.rotate(phase * 1.6 + view.heading);
      ctx.lineWidth = 0.014;
      ctx.strokeStyle = "#b8ed7f";
      ctx.globalAlpha = lock * 0.9;
      ctx.beginPath();
      for (let i = 0; i < 72; i++) {
        const angle = (tau * i) / 72,
          c = cos(angle),
          s = sin(angle),
          rad = i % 6 === 0 ? 1.1 : 0.98;
        ctx.moveTo(c * 0.93, s * 0.93);
        ctx.lineTo(c * rad, s * rad);
      }
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 0.83, 0, tau);
      ctx.stroke();
      ctx.restore();
    }
    ctx.strokeStyle = "#beead680";
    ctx.setLineDash([3, 5]);
    ctx.beginPath();
    line(cx, H * 0.123, cx, H * 0.858);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
    ctx.setLineDash([]);
    if (view.queue) {
      for (let i = 0; i < 3; i++) {
        const q = view.queue,
          ratio = q.stalled ? 0 : clamp(q.progress * 3 - i);
        const x = mix(center[1].x, center[2].x, ratio) + (i - 1) * zoom * 0.31;
        const y = mix(center[1].y, center[2].y, ratio);
        ctx.fillStyle = "#051511";
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, tau);
        ctx.fill();
        ctx.fillStyle = q.stalled ? "#ffc255" : "#92ffeb";
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, tau);
        ctx.fill();
      }
    }
    ctx.restore();
  };
  // The depth-tested pixel also identifies the frontmost layer under a tap.
  model.pick = (x: number, y: number) =>
    (ids?.[Math.floor(y * H) * W + Math.floor(x * W)] || 0) - 1;
  return model;
}
