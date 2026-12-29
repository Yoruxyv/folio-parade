const limit = 8 * 1024 * 1024;

// Probe only on a shot request. A range host returns two bytes and keeps
// native streaming. A full-file host has already sent the clip we need.
export async function localClip(video: HTMLVideoElement, signal: AbortSignal) {
  const sources = [...video.querySelectorAll("source")];
  const source = sources.find(s => s.src === video.currentSrc)
    ?? sources.find(s => !s.type || video.canPlayType(s.type));
  const size = Number(source?.dataset.bytes);
  if (!source || !(size > 0 && size <= limit)) return;

  const response = await fetch(source.src, {
    headers: { Range: "bytes=0-1" },
    signal,
  });
  const reader = response.body?.getReader();
  if (!reader) return;
  try {
    if (response.status !== 200 || Number(response.headers.get("Content-Length")) > limit)
      return;
    // A replacement may be larger than the file measured at build time.
    // Count decoded bytes even when Content-Length is absent or compressed.
    const parts: BlobPart[] = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > limit) return;
      parts.push(value);
    }
    if (total) return new Blob(parts, {
      type: response.headers.get("Content-Type") || source.type,
    });
  } finally {
    await reader.cancel();
  }
}
