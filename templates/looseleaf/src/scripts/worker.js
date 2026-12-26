import { createSheet } from "./sheet.js";
const sheet = createSheet();
self.onmessage = ({ data: { method, args, id, buffer } }) => {
  if (method === "render") {
    const result = sheet.render(buffer, args);
    self.postMessage({ ...result, id }, [result.buffer]);
  } else sheet[method](...args);
};
