export interface EducationEntry { title: string; institution: string; date?: string; description?: string }
export const education: EducationEntry[] = [
  {title:"Information Systems student",institution:"HICMIS"},
  {title:"ASP.NET Core & C# backend track",institution:"Erasoft"},
];
export const academic = { degree: "B.Sc. Information Systems", institute: "HICMIS", years: "[Study years]", startYear: undefined as number | undefined, endYear: undefined as number | undefined, currentYear: undefined as number | undefined, subjects: "[Relevant subjects]" };
export interface LearningItem { type: "Course" | "Certificate"; title: string; issuer: string; date: string; image?: string; viewUrl?: string; verifyUrl?: string; pdfUrl?: string }
export const learningItems: LearningItem[] = [{ type: "Course", title: "ASP.NET Core & C# course", issuer: "Erasoft", date: "[Course date]" }];
