export const screenings = [
  { start: '18:15', title: 'The Floodlights', length: 88 },
  { start: '19:00', title: 'Night Ferry', length: 46 },
  { start: '20:30', title: 'Out of Uniform', length: 106 },
  { start: '21:50', title: 'After the Fall', length: 121 },
];

export function schedule(lastTrain: string) {
  const minutes = (clock: string) => {
    const [h, m] = clock.split(':').map(Number);
    return h * 60 + m;
  };
  return screenings.map(({ start, title, length }) => {
    const left = minutes(lastTrain) - minutes(start) - length - 15;
    return { start, title, left, reachable: left >= 0 };
  });
}
