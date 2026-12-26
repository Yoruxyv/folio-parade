import SheetWorker from "./worker.js?worker&inline";
import { createSheet } from "./sheet.js";

// Reuse one transferable pixel buffer. Keep only the latest pending
// gesture while the mesh is busy. There is no queued replay after a fast drag.
export function renderer(canvas, onFailure) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  const shadow = document.createElement("canvas");
  const pen = shadow.getContext("2d", { willReadFrequently: true });
  const blur = 7;
  function paint({ buffer, width, height, maskPath, lift }) {
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      shadow.width = Math.ceil(width / blur);
      shadow.height = Math.ceil(height / blur);
    }
    ctx.putImageData(new ImageData(new Uint8ClampedArray(buffer), width, height), 0, 0);
    if (lift <= 0) {
      ready();
      return;
    }
    pen.clearRect(0, 0, shadow.width, shadow.height);
    pen.beginPath();
    let left = width, right = 0, top = height, bottom = 0;
    for (let i = 0; i < maskPath.length; i += 2) {
      const x = maskPath[i], y = maskPath[i + 1];
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
      pen.lineTo(x / blur, y / blur);
    }
    pen.closePath();
    pen.fillStyle = "rgba(12,21,49,.28)";
    pen.fill();
    // Limit both composite passes to the paper, including the interpolation
    // fringe and the offset of the softer shadow. Keep the original sampling.
    const pad = 2 * blur;
    ctx.save();
    ctx.beginPath();
    ctx.rect(Math.floor(left) - pad, Math.floor(top) - pad,
      Math.ceil(right - left) + 2 * pad + 4, Math.ceil(bottom - top) + 2 * pad + 8);
    ctx.clip();
    ctx.globalCompositeOperation = "destination-over";
    ctx.globalAlpha = Math.min(1, Math.max(0, lift));
    // A dense contact footprint and a softer, longer penumbra.
    ctx.globalAlpha *= 0.76;
    ctx.drawImage(shadow, 0, 0, width, height);
    ctx.globalAlpha *= 0.35;
    ctx.drawImage(shadow, 4 * lift, 8 * lift, width, height);
    ctx.restore();
    ready();
  }
  let buffer,
    local,
    worker,
    pending,
    busy = false,
    epoch = 0,
    reveal;
  function render(...args) {
    if (local) {
      paint(local.render(null, args));
      return;
    }
    if (busy) {
      pending = args;
      return;
    }
    busy = true;
    worker.postMessage({ method: "render", buffer, args, id: epoch }, buffer ? [buffer] : []);
    buffer = null;
  }
  function ready() {
    if (reveal) {
      reveal();
      reveal = null;
    }
  }
  try {
    if (typeof Worker === "undefined") local = createSheet();
    else {
      worker = new SheetWorker();
      worker.onerror = (e) => {
        e.preventDefault();
        worker.terminate();
        onFailure();
      };
      worker.onmessage = ({ data }) => {
        buffer = data.buffer;
        if (data.id === epoch) paint(data);
        busy = false;
        if (pending) {
          const args = pending;
          pending = null;
          render(...args);
        }
      };
    }
  } catch {
    worker?.terminate();
    local = createSheet();
  }
  if (!local && !worker) return null;
  function upload(key, tex, profileEnd) {
    const pixels = tex.getContext("2d").getImageData(0, 0, tex.width, tex.height);
    const args = [key, pixels, profileEnd];
    if (local) local.upload(...args);
    else worker.postMessage({ method: "upload", args }, [pixels.data.buffer]);
  }
  function cancel() {
    epoch++;
    pending = null;
    reveal = null;
  }
  function bind(a, b, c, onFirstPaint) {
    cancel();
    reveal = onFirstPaint;
    const args = [a, b, c, innerWidth, innerHeight, devicePixelRatio];
    if (local) local.bind(...args);
    else worker.postMessage({ method: "bind", args });
  }
  return { upload, bind, render, cancel };
}
