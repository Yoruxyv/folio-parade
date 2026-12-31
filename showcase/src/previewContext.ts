// Keep the gallery state across preview switches, without copying preview
// width, unrelated query parameters or an old template into the gallery.
export function withGalleryContext(path: string, params: URLSearchParams) {
  const url = new URL(path, location.origin);
  for (const key of ["q", "category", "view"]) {
    const value = params.get(key);
    if (value) url.searchParams.set(key, value);
  }
  return url.pathname + url.search;
}
