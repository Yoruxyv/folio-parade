import type { Profile, Workshop } from "./types";

export function validate(profile: Profile, classes: Workshop[]) {
  function requireText(values: string[], context: string) {
    if (values.some(v => !v?.trim())) throw new Error("Complete the text for " + context);
  }
  function ids(values: string[], context: string) {
    if (!values.length || values.some(id => !/^[a-z][a-z0-9-]*$/.test(id)) || new Set(values).size !== values.length)
      throw new Error("Add at least one unique, lowercase ID per entry in " + context);
  }
  requireText([profile.name, profile.description],"profile");
  if (profile.email && !/^[^\s@?#]+@[^\s@?#]+\.[^\s@?#]+$/.test(profile.email)) throw new Error("Check the email address");
  ids(classes.map(c => c.id), "workshops");
  for (const w of classes) {
    requireText([w.title,w.summary,w.venue,w.hours,w.date,w.help,w.host],w.id);
    ids(w.paths.map(x=>x.id),w.id+" paths");
    for (const path of w.paths) {
      requireText([path.name,path.route,path.alternative],path.id);
      if (path.blocked) {
        if (path.tasks.length) throw new Error("An unsupported path cannot award checks");
        continue;
      }
      ids(path.tasks,path.id+" tasks");
      for (const id of path.tasks) {
        const task = w.checks[id];
        if (!Object.hasOwn(w.checks,id)) throw new Error("Missing check " + id);
        requireText([task.title,task.instruction,task.expect,task.fallback],id);
        if (task.link && (!task.link.label.trim() || URL.parse(task.link.url)?.protocol !== "https:"))
          throw new Error("Use a labelled HTTPS help link in " + id);
      }
      if (path.tasks.every(id => w.checks[id].optional)) throw new Error("Include a required task in " + path.id);
    }
  }
}
