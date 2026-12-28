export function printProof(svg: SVGElement, ink: string, stock: string, spot: string) {
  svg.style.setProperty('--ink', ink);
  svg.style.setProperty('--stock', stock);
  svg.style.setProperty('--spot', spot);
}
