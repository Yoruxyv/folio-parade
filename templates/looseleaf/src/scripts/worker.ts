import { createSheet, type Frame, type Pose, type Sheet } from "./sheet";

export type SheetRequest =
  | { method: "upload"; args: Parameters<Sheet["upload"]> }
  | { method: "bind"; args: Parameters<Sheet["bind"]> }
  | { method: "render"; args: Pose; id: number; buffer: ArrayBuffer | null };
export type SheetReply = Frame & { id: number };

// This module runs in a dedicated worker. Keep its port local to avoid mixing
// worker globals into the DOM types used by the rest of the starter.
declare const self: {
  onmessage: (event: MessageEvent<SheetRequest>) => void;
  postMessage(frame: SheetReply, transfer: Transferable[]): void;
};

const sheet = createSheet();
self.onmessage = ({ data }) => {
  switch (data.method) {
    case "upload":
      sheet.upload(...data.args);
      break;
    case "bind":
      sheet.bind(...data.args);
      break;
    case "render": {
      const result = sheet.render(data.buffer, data.args);
      self.postMessage({ ...result, id: data.id }, [result.buffer]);
      break;
    }
  }
};
