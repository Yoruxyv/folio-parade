import { apps } from "./apps";
import { profile } from "./profile";
import type { App, Feature, Step } from "./types";

export const address = (app: App, feature: Feature, step: Step) =>
  [app.id, feature.id, step.id].join("-");

export const serial = (position: number) => String(position).padStart(2, "0");
const addresses = new Set<string>();
const checkIds = (rows: { id: string }[], owner: string) => {
  if (!rows.length) throw new Error(`${owner} needs at least one entry`);
  const names = new Set<string>();
  for (const { id } of rows) {
    if (names.has(id) || !/^[a-z][a-z0-9-]*$/.test(id)) throw new Error(`Check ${owner} id "${id}"`);
    names.add(id);
  }
};

function validateLink(link: { label: string; url: string }, context: string) {
  if (!link.label.trim() || URL.parse(link.url)?.protocol !== "https:") {
    throw new Error(`Check ${context}. Use a descriptive label and an absolute HTTPS URL.`);
  }
}

checkIds(apps, "apps");
if (!profile.name.trim()) throw new Error("Provide a name in profile.ts");
if (profile.website) validateLink(profile.website, "profile website");
if (profile.email && !/^[^\s?&@]+@[^\s?&@]+\.[^\s?&@]+$/.test(profile.email)) {
  throw new Error("Check the contact email");
}

export const collection = apps.flatMap((app) => {
  checkIds(app.features, app.name);
  if (app.accent && !/^#[0-9a-f]{6}$/i.test(app.accent)) throw new Error("Use a six-digit hex accent");
  if (app.store) {
    if (app.status) throw new Error("Use a store link on an active project only");
    validateLink(app.store, app.name + " listing");
  }
  return app.features.map((feature) => {
    checkIds(feature.steps, feature.title);
    const links = feature.steps.map((step) => {
      const key = address(app, feature, step);
      if (addresses.has(key)) throw new Error(`Duplicate permalink: ${key}`);
      if (app.status === "confidential" && (step.capture || step.scene)) {
        throw new Error("Confidential projects must be text only");
      }
      if (step.capture && !step.capture.alt.trim()) throw new Error(`Missing alt text at ${key}`);
      addresses.add(key);
      return "#" + key;
    });
    return { app, feature, links };
  });
});
