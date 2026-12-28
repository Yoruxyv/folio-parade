import type { Owner } from "./owner";
export const student: Owner = {
  name: "김한결",
  language: "ko",
  introduction: "서울에서 컴퓨터 과학을 공부하며 주말에는 활자를 수집합니다.",
  links: [
    { label: "깃허브", href: "https://github.com/topics/typography" },
    { label: "글꼴 수집", href: "https://fonts.google.com/?subset=korean" }
  ]
};
export const independent: Owner = {
  name: "Alexandra Kwiatkowska",
  introduction: "I make tools for people who run their own archives.",
  links: [
    {label: "GitHub", href: "https://github.com/topics/digital-preservation"},
    {label: "Reading list", href: "https://www.dpconline.org/handbook"},
    {label: "Web archives", href: "https://github.com/awesome-selfhosted/awesome-selfhosted#archiving-and-digital-preservation-dp"},
  ],
  linkBack: { url: "https://archives.example/ola/", label: "ola" }
};
