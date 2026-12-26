interface Template {
  number: number;
  name: string;
  category: string;
  description: string;
  audience: string;
  title: string;
  focus: string;
  needs: string;
  example: string;
  file: string;
  mobile: string;
  related: string[];
}

const entries = import.meta.glob<Template>("../../templates/*/template.json", {
  eager: true,
  import: "default",
});
export const catalog = Object.entries(entries)
  .map(([file, data]) => ({ ...data, slug: file.split("/").at(-2)! }))
  .sort((a, b) => a.number - b.number);
const url = import.meta.env.PUBLIC_REPOSITORY_URL?.trim().replace(/\/$/, "") || "";
export const repository = /^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/.test(url) ? url : "";
