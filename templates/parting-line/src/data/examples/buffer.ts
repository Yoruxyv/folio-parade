// The sender assigns strictly increasing, positive sequence numbers.
export function receive(sequence: number, lastAck: number) {
  if (sequence <= lastAck) return 'ALREADY_STORED';
  return sequence === lastAck + 1 ? 'APPEND' : 'REQUEST_GAP';
}
