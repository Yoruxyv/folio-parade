export type Motif = "echo" | "iris" | "transit";
export type Incident = {
  motif?: Motif;
  id: string;
  name: string;
  year?: number;
  title: string;
  symptom: string;
  assumption?: string;
  evidence: string;
  change: string;
  verification?: string;
  unknown?: string;
  role: string;
  source?: string;
};
export type Portfolio = {
  name: string;
  role: string;
  intro: string;
  about?: string;
  instrumentNote?: boolean;
  email: string;
  github?: string;
  resume?: string;
  sample?: boolean;
  display?: {
    id: string;
    start: [string, string];
    middle: [string, string];
    question: string;
    end: [string, string];
    before: string;
    after: string;
    exercise?: { key: string; order: string };
  };
  experience?: { role: string; period: string; detail: string }[];
  // Plain writing for an owner who does not publish incident reports.
  notes?: {
    motif?: Motif;
    id: string;
    title: string;
    year?: string;
    summary: string;
    text: string;
    note?: string;
    source?: string;
  }[];
  incidents: Incident[];
};
export const portfolio: Portfolio = {
  name: "Elias Ward",
  role: "Backend engineer · Order systems",
  intro:
    "I build order systems and investigate what happens after a request goes quiet.",
  email: "elias@example.org",
  // Remove this flag after replacing the fictional profile to allow indexing.
  sample: true,
  instrumentNote: true,
  about:
    "I start with the trace and write down what it cannot tell me. I work between application code and storage, usually where two teams disagree about what “done” means.",
  display: {
    id: "counterfoil",
    start: ["One cart.", "Two orders."],
    middle: ["One cart.", "Same intent?"],
    question:
      "A cart can be used twice. How could I tell a second purchase from a retry?",
    end: ["One key.", "One order."],
    before:
      "A lost response made the app retry. My checkout service accepted both requests.",
    after:
      "I gave each checkout its own key. A retry now returns the order I saved the first time.",
    exercise: { key: "june-14", order: "C07" },
  },
  incidents: [
    {
      id: "counterfoil",
      motif: "echo",
      name: "Counterfoil",
      year: 2026,
      title: "The missing reply",
      role: "Checkout API and replay test",
      symptom:
        "Two orders appeared for a single checkout. The buyer had pressed the button once.",
      assumption:
        "I thought the button was firing twice. Disabling it after the first tap did not stop the duplicate.",
      evidence:
        "Both requests carried the same cart and amount. A local trace put the lost reply after the first commit and before a transport retry. A matching cart alone cannot prove intent.",
      change:
        "I assigned a key to the checkout intent, scoped it to the account and enforced uniqueness in the same transaction that records the order. A repeat reads the stored result. A conflicting payload is rejected.",
      verification:
        "I replayed the original key after discarding its first response. The second call returned the first order ID. The two calls below show that sequence.",
      unknown:
        "The local exercise covers a sequential retry. It does not test concurrent writes, retention after expiry or an external payment processor.",
    },
    {
      id: "lantern",
      motif: "iris",
      name: "Lantern Room",
      year: 2025,
      title: "The out-of-order reply",
      role: "Client state and fixtures",
      symptom: "A settled charge changed back to pending after a refresh.",
      assumption:
        "I suspected a stale cache. The responses were both fresh when sent.",
      evidence:
        "An older response arrived last. Request order alone was a poor guide to which snapshot belonged on screen.",
      change:
        "I assigned a revision at the writer and ignored older revisions for the same charge in the client store. Keeping the latest value trades some immediate feedback for consistency.",
      verification:
        "I delivered the same two fixtures in both orders and checked the visible status.",
      unknown:
        "The fixture has one writer. Revision assignment across multiple writers needs a separate test.",
    },
    {
      id: "deadletter",
      motif: "transit",
      name: "Dead Letter",
      year: 2024,
      title: "One delivery, two workers",
      role: "Worker lease and test harness",
      symptom: "Two workers attempted to send a single receipt.",
      assumption:
        "I blamed duplicate queue entries. The local queue contained a single message.",
      evidence:
        "The first worker was still running after its lease expired. A second worker was allowed to claim the message.",
      change:
        "I added a lease heartbeat and used the same delivery key when handing off to a provider. The extra heartbeat adds traffic.",
      verification:
        "I paused the worker clock past its deadline and checked that the stale worker could no longer record completion.",
      unknown:
        "A provider without duplicate suppression may still send twice after a lost reply.",
    },
  ],
  experience: [
    {
      role: "Staff engineer",
      period: "2024 to present",
      detail:
        "I work on transaction boundaries, replay behavior and debugging tools for checkout.",
    },
    {
      role: "Backend developer",
      period: "2021 to 2024",
      detail:
        "I wrote queue workers and built fixtures for services that return late or out of order.",
    },
  ],
};
