// London, 26 October 2025. Only this hour occurs twice.
// The scanner supplies a validated HH:MM and an optional offset.
export function readScan(time: string, offset?: '+01:00' | '+00:00') {
  if (time.startsWith('01:') && !offset) return 'OFFSET_REQUIRED';
  const zone = offset ?? (time < '01:00' ? '+01:00' : '+00:00');
  return new Date('2025-10-26T' + time + zone).toISOString();
}
