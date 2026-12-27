import type { Profile } from "../lib/catalogue";

export const profile: Profile = {
  name: "Spoolset",
  headline: "Keep the good bits.",
  purpose: "Turn a field recording into named WAV clips on your desktop. The original stays intact.",
  fictional: true,
  // Use "drive" for the plain shell or { src, alt } for a custom image from public/.
  artwork: "cassette",
  // logo: "brand/logo.svg",
  // docs: { label: "Read the manual", url: "manual.pdf" },
  labels: {
    windows: "Windows", macos: "macOS", linux: "Linux",
    x64: "x64", arm64: "ARM64", installer: "Installer", portable: "Portable",
  },
  colors: { windows: "#ff5518", macos: "#456aff", linux: "#a8df22" },
  help: [
    {
      processorGuide: true,
      question: "Which processor should I pick?",
      answer: "On Windows, read System type in Settings → System → About. On a Mac, choose ARM64 for Apple silicon or x64 for Intel. On Linux, x86_64 means x64 and aarch64 means ARM64.",
    },
    {
      question: "Should I use an installer or a portable build?",
      answer: "Choose the installer to add Spoolset to your applications. Portable builds stay in a folder you choose. Keep that folder on a writable drive so Spoolset can save your markers next to the app.",
    },
    {
      question: "My recording opens without its markers. Why?",
      answer: "Open the .spool project instead of the WAV file. If you moved the original, choose Relink source in the project and point to the recording in its new location.",
    },
    {
      question: "Can I export without changing the sample rate?",
      answer: "Choose Match source in the export panel. Each WAV will use the recording’s sample rate, bit depth and channel layout. Spoolset writes the clips to a separate folder.",
    },
  ],
  // Remove this block for another product, or use preview for a screenshot.
  audioExample: {
    source: "South pier.wav", duration: 240,
    clips: [
      { start: 19, end: 48, name: "Mooring ropes" },
      { start: 92, end: 145, name: "Ferry horn" },
      { start: 191, end: 217, name: "Gull call" },
    ],
  },
};
