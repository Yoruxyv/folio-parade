import type { Build, Release } from "../lib/catalogue";

const setup = ["Open the installer and choose a destination folder.", "Launch Spoolset from Start and open a WAV recording."];
const portable = ["Extract the entire ZIP to a writable folder.", "Open Spoolset from that folder. Keep the support files beside it."];
const mac = ["Open the disk image and drag Spoolset into Applications.", "Eject the image, then open Spoolset from Applications."];
const linux = ["Open the DEB in your package manager and select Install.", "Open Spoolset from the applications menu."];
// The first build is selected initially. Leave out combinations you do not publish.
const current: Build[] = [
  {
    system: "windows", cpu: "x64", package: "installer",
    target: { kind: "sample", filename: "Spoolset-2.4.1-win-x64.msi" },
    requires: "Windows 10 or 11 · Intel or AMD 64-bit", size: "28 MB", steps: setup,
  },
  {
    system: "windows", cpu: "x64", package: "portable",
    target: { kind: "sample", filename: "Spoolset-2.4.1-win-x64.zip" },
    requires: "Windows 10 or 11 · Intel or AMD 64-bit", size: "32 MB", steps: portable,
  },
  {
    system: "windows", cpu: "arm64", package: "installer",
    target: { kind: "sample", filename: "Spoolset-2.4.1-win-arm64.msi" },
    requires: "Windows 11 · Arm-based PC", size: "26 MB", steps: setup,
  },
  {
    system: "macos", cpu: "arm64", package: "installer",
    target: { kind: "sample", filename: "Spoolset-2.4.1-mac-arm64.dmg" },
    requires: "macOS 13 or later · Apple silicon", size: "25 MB", steps: mac,
  },
  {
    system: "macos", cpu: "x64", package: "installer",
    target: { kind: "sample", filename: "Spoolset-2.4.1-mac-x64.dmg" },
    requires: "macOS 13 or later · Intel Mac", size: "27 MB", steps: mac,
  },
  {
    system: "macos", cpu: "arm64", package: "portable",
    target: { kind: "sample", filename: "Spoolset-2.4.1-mac-arm64.zip" },
    requires: "macOS 13 or later · Apple silicon", size: "30 MB",
    steps: ["Unzip the archive in a writable folder.", "Keep the app and its Settings folder together. Open Spoolset."],
  },
  {
    system: "linux", cpu: "x64", package: "installer",
    target: { kind: "sample", filename: "spoolset_2.4.1_amd64.deb" },
    requires: "Ubuntu 22.04 or 24.04 · x86_64", size: "24 MB", steps: linux,
  },
  {
    system: "linux", cpu: "arm64", package: "installer",
    target: { kind: "sample", filename: "spoolset_2.4.1_arm64.deb" },
    requires: "Ubuntu 22.04 or 24.04 · aarch64", size: "22 MB", steps: linux,
  },
  {
    system: "linux", cpu: "x64", package: "portable",
    target: { kind: "sample", filename: "spoolset-2.4.1-x86_64.AppImage" },
    requires: "Ubuntu 22.04 or 24.04 · x86_64 · FUSE 2", size: "35 MB",
    steps: ["Move the AppImage into a writable folder.", "Allow execution in File Properties → Permissions, then open the file."],
  },
];
export const releases: Release[] = [
  {
    version: "2.4.1", date: "2026-10-18", status: "current",
    changes: ["Export a separate WAV for every named range in one pass.", "Keep the last marker visible when zooming into a long recording."],
    builds: current,
  },
  {
    version: "2.3.0", date: "2026-07-05", status: "past",
    changes: ["Added a portable Windows edition for recording kits shared between computers. Only that edition remains available."],
    builds: [{
      system: "windows", cpu: "x64", package: "portable",
      target: { kind: "sample", filename: "Spoolset-2.3.0-win-x64.zip" },
      requires: "Windows 10 or 11 · Intel or AMD 64-bit", size: "30 MB", steps: portable,
    }],
  },
  {
    version: "2.2.0", date: "2026-04-11", status: "withdrawn",
    changes: ["Added project markers for four-channel field recordings."],
    reason: "This release could shift markers after a sample rate change. Reopen the original project in the current version before exporting.",
  },
];
