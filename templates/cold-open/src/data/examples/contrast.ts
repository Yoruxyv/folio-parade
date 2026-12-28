function luminance(hex: string) {
  const [red, green, blue] = [1, 3, 5].map(index => {
    const n = parseInt(hex.slice(index, index + 2), 16) / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function contrast(foreground: string, background: string) {
  const [a, b] = [luminance(foreground), luminance(background)];
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  return ratio.toFixed(2) + ':1 · ' + (ratio >= 4.5 ? 'AA pass' : 'AA fail');
}
