import { profile } from "./profile";

const english = {
  skip: "Skip to dishes",
  visit: "Visit",
  find: "Find us",
  print: "Print menu",
  service: "Choose service",
  sections: "Menu sections",
  branch: (name: string) => `Visit ${name}`,
  contact: "Contact",
  directions: "Directions",
  reviewed: "Menu reviewed",
  example: "Fictional café",
};

const indonesian: typeof english = {
  skip: "Langsung ke hidangan",
  visit: "Kunjungan",
  find: "Lokasi",
  print: "Cetak menu",
  service: "Pilih waktu makan",
  sections: "Bagian menu",
  branch: (name) => `Kunjungi ${name}`,
  contact: "Kontak",
  directions: "Petunjuk arah",
  reviewed: "Menu ditinjau",
  example: "Kafe fiktif",
};

export const labels = /^id(?:-|$)/i.test(profile.lang) ? indonesian : english;
