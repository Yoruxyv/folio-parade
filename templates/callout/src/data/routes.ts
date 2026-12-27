import { districts, services, type Rule } from "./services";

const statuses = {
  covered: { title: "Covered", ask: "When could you visit and what would it cost?" },
  ask: { title: "Ask first", ask: "Would a visit be possible? What conditions apply?" },
  outside: { title: "Outside area", ask: "I see this visit is outside your route. Can you suggest an alternative?" },
  unknown: { title: "Unlisted", ask: "Can you check whether you cover this job here?" },
};

function validate(rows: {id: string; name: string[] | string}[]) {
  if (!rows.length) throw Error("Add at least one service and one district.");
  const seen = new Set<string>();
  for (const row of rows) {
    if (!/^[a-z0-9-]+$/.test(row.id) || row.id === "unlisted") throw Error("Invalid or reserved ID " + row.id);
    const tokens = new Set([row.id, ...[row.name].flat()].map(v => v.trim().normalize("NFKC").toLowerCase()));
    for (const token of tokens) {
      if (!token || seen.has(token)) throw Error("Empty or ambiguous route label or ID " + token);
      seen.add(token);
    }
  }
}
validate(districts.map(d => ({id:d.id, name:[d.name, ...d.aliases ?? []]})));
validate(services);
export const areas = [...districts, {id:"unlisted", name:"Somewhere else"}];

export const directory = services.map(service => {
  for (const key of Object.keys(service.rules)) {
    if (!districts.some(d => d.id === key)) throw Error("Unknown district " + key);
  }
  const routes = areas.map(area => {
    const rule: Rule | undefined = service.rules[area.id];
    const status = rule?.status ?? "unknown";
    const { title, ask } = statuses[status];
    const where = area.id === "unlisted" ? "[my district]" : area.name;
    return {
      id: "visit-" + service.id + "." + area.id,
      service: service.id, area: area.id, status, title,
      label: area.name + " · " + service.name,
      note: rule?.note || (status === "unknown" ? "We have no route listed for this combination. Call with your district so we can check." : status === "outside" ? "Call to ask about alternatives." : "Call to check the details before arranging a visit."),
      bring: status === "outside" ? "" : service.bring,
      message: "Hello, I’m asking about " + service.name + " in " + where + ". " + ask,
    };
  });
  // A job alone is a question, never a coverage decision.
  const question = {
    id: "visit-" + service.id, service: service.id, area: "",
    label: service.name, status: "pending" as const,
  };
  return { ...service, question, routes };
});

type ServiceEntry = (typeof directory)[number];
export type Selection = ServiceEntry["question"] | ServiceEntry["routes"][number];
