export function move(key: string, index: number, length: number) {
  if (length < 1) return -1;
  switch (key) {
    case "Home":
      return 0;
    case "End":
      return length - 1;
    case "ArrowLeft":
      return (index + length - 1) % length;
    case "ArrowRight":
      return (index + 1) % length;
    default:
      return index;
  }
}
