import type { Owner } from "./types";

// First project = featured work. Keep published IDs stable.
const profile: Owner = {
  name: "Noor Tan",
  role: "Infrastructure engineer",
  email: "noor@example.org",
  about: "I build tools for the person who gets paged at three in the morning. I like being able to unplug the network cable and keep working.",
  projects: [
    {
      id: "gull", title: "Gull", year: "2024", status: "current",
      intro: "An offline log viewer for files larger than your laptop’s memory.",
      summary: "Search local logs by timestamp or text.",
      role: "Design and implementation",
      notes: [
        "Open a local text file and choose a time range. Gull reads the file in chunks, saving the byte offset of the first event in each minute. The lines themselves stay on disk.",
        "If you’re moving from Jetty, bring your timestamp patterns. Discard the old search index. Gull builds its own map as it reads.",
        "A full-text search still has to scan the file. I chose a slower first search so you can start reading the last few minutes of a log straight away."
      ],
      sample: {
        caption: "Test input · filter from 09:42 to see the retry",
        text: "09:41:58  upload  timeout\n09:42:02  upload  retry\n09:42:03  upload  complete"
      }
    },
    {
      id: "reed", title: "Reed", year: "2022", status: "current",
      summary: "A small utility that strips secrets from bug reports.",
      role: "Maintainer",
      notes: [
        "Paste a request trace into the local editor. Reed blanks the values of named headers before you copy the result. I still check the body by hand.",
        "Header names are case insensitive. The first version missed a lowercase authorization header. I kept that line as a regression test."
      ],
      sample: { caption: "Redacted request header", text: "authorization: [removed]\ncontent-type: text/plain" }
    },
    {
      id: "jetty", aliases: ["log-reader"], title: "Jetty", year: "2020", status: "retired", ended: "June 2024",
      summary: "Desktop log search with an in-memory index.",
      role: "Author",
      reason: "Jetty kept its entire search index in memory. Large traces froze the very machines I used on call.",
      lesson: "I now test the largest input on the smallest machine before choosing an index.",
      replacement: { id: "gull", kept: "Gull uses Jetty’s timestamp parser. Only the offsets stay in memory." },
      notes: [
        "Jetty stored a copy of each matching line alongside its timestamp. Repeated events looked cheap on a short test log. On an overnight trace, the copies grew until the operating system began swapping.",
        "I kept a short fixture for the parser. Two records can have the same second. A time lookup needs to return the first matching line so neither record disappears."
      ],
      sample: { caption: "Parser fixture · both rows must survive", text: "06:18:14  disk  mounted\n06:18:14  disk  ready" }
    }
  ]
};
export default profile;
