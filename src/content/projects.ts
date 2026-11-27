export type ProjectType = "client" | "team" | "graduation" | "personal" | "practice";
export interface Project {
  slug: string; name: string; tier: "super" | "sub"; domain: string;
  number: string; cover: { light?: string; dark?: string };
  accentWord: string; summaryLead: string; summaryEmphasis: string;
  summary: string; features: string[]; stack: string[];
  liveUrl?: string; sourceUrl?: string; technical?: string[];
  type: ProjectType | "[type]"; problem?: string; solution?: string; role?: string; benefits?: string;
  timeline?: string; architecture?: string[];
  decisions?: { title: string; why: string }[]; images: { src: string; alt: string; caption?: string }[];
  year: string; testimonialId?: string; related?: string[];
  og?: string; social?: string;
}

const projectEntries: (Omit<Project, "images" | "number" | "cover" | "type" | "year" | "accentWord" | "summaryLead" | "summaryEmphasis"> & {type?: ProjectType; year?: string})[] = [
  { slug:"alasma-admin", name:"AlAsma Admin", tier:"super", domain:"Publishing platform", summary:"A publishing platform for book sales, inventory and author reporting.", features:["Book sales and inventory management.","Author dashboard for sales and royalty tracking.","Publishing status updates and financial reports."], stack:["ASP.NET Core","SQL Server","Entity Framework"], liveUrl:"https://al-asma-admin.runasp.net/", sourceUrl:"https://github.com/ziadeslam-git/AlAsma.Admin" },
  { slug:"smart-store", name:"Smart Store E-Commerce", tier:"super", domain:"E-commerce platform", summary:"A graduation project combining customer shopping, administration and identity workflows.", features:["Admin operations for catalog, orders, shipments, payments, discounts, reviews and users.","Customer storefront with cart, wishlist, checkout, order history and reviews.","Account management, password reset and role-based access.","Stock-aware variants, coupons and payment and shipment states.","Arabic and English localization and Cloudinary media management."], stack:[".NET 10","ASP.NET Core MVC","Razor Views","Entity Framework Core 10","SQL Server","ASP.NET Core Identity","Stripe.net","Cloudinary","MailKit SMTP","Tailwind CSS","ASP.NET Core Localization"], technical:["Admin, Customer and Identity areas with controllers, ViewModels, repositories and a Unit of Work layer.","Stripe sandbox supports card checkout experiments; MailKit supports email flows.","Domain entities include products, variants, carts, orders, payments, shipments, discounts, reviews, addresses and users."], liveUrl:"https://e-commerce-team-2.runasp.net/", sourceUrl:"https://github.com/ziadeslam-git/ECommerce_System" },
  { slug:"hospital-clinics", name:"Hospital & Clinics System", tier:"super", domain:"Healthcare systems", summary:"Patient registration, appointments and medical records across clinics.", features:["Patient registration, appointment scheduling and medical records.","Doctor management and treatment history across multiple clinics.","Designed to improve workflow and reduce manual errors."], stack:["C#",".NET 8","PostgreSQL"] },
  { slug:"bank-management", name:"Bank Management System", tier:"sub", domain:"Financial services", summary:"Account management and basic financial transactions.", features:["Account creation, deposits, withdrawals and balance tracking.","Transaction validation and data consistency handling."], stack:["C#",".NET Core","SQL Server","Redis"] },
  { slug:"cinema-system", name:"Cinema System", tier:"sub", domain:"Entertainment systems", summary:"Movie browsing and ticket booking with seat selection.", features:["Browse available movies and book tickets.","Seat selection and showtime organization."], stack:["C#","ASP.NET Web API","MongoDB"] },
];
export const projects: Project[] = projectEntries.map((project, index) => {
  const nameParts = project.name.split(" ");
  const summaryParts = project.summary.split(" ");
  const midpoint = Math.ceil(summaryParts.length / 2);
  return {
  ...project,
  accentWord: nameParts[nameParts.length - 1],
  summaryLead: summaryParts.slice(0, midpoint).join(" "),
  summaryEmphasis: summaryParts.slice(midpoint).join(" "),
  number: String(index + 1).padStart(2, "0"),
  year: project.year ?? "[year]",
  type: project.slug === "smart-store" ? "graduation" : project.type ?? "[type]",
  cover: { light: `images/projects/${project.slug}/cover-light.webp`, dark: `images/projects/${project.slug}/cover-dark.webp` },
  og: `images/projects/${project.slug}/og.png`,
  social: `images/projects/${project.slug}/social.webp`,
  role: project.role ?? "[Your role and contribution]",
  timeline: project.timeline ?? "[Project timeline]",
  problem: project.problem ?? "[Problem and context to be confirmed]",
  solution: project.solution ?? "[Solution details to be confirmed]",
  benefits: project.benefits ?? "[Who benefits and how, to be confirmed]",
  architecture: project.technical,
  images: project.slug === "alasma-admin" ? [{src:"images/source/alasma-admin.png", alt:"AlAsma Admin sales dashboard", caption:"AlAsma Admin dashboard"}] : [],
};
});
