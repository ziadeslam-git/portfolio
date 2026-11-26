export interface SocialLink { label: string; href?: string; display: string }
export const links: SocialLink[] = [
  { label: "Email", href: "mailto:ziadeslam.53200@gmail.com", display: "ziadeslam.53200@gmail.com" },
  { label: "LinkedIn", href: "https://linkedin.com/in/ziad-elkholy", display: "ziad-elkholy" },
  { label: "GitHub", href: "https://github.com/ziadeslam-git", display: "ziadeslam-git" },
  { label: "TikTok", display: "[placeholder]" },
  { label: "Mostaql", display: "[placeholder]" },
  { label: "Khamsat", display: "[placeholder]" },
  { label: "Baaeed", display: "[placeholder]" },
];
// Retained for review; the owner indicated that contact details may have changed.
export const previousContactDetails: SocialLink[] = [
  { label: "Previous email", href: "mailto:ziadeslam.dev@gmail.com", display: "ziadeslam.dev@gmail.com" },
  { label: "Phone", href: "https://wa.me/201040603279", display: "+20 104 060 3279" },
  { label: "Facebook", href: "https://www.facebook.com/Ziadeslam53", display: "Ziadeslam53" },
];
