export const contactEmail = "hello.aysapat@gmail.com"; // keep your real email
export const contactHref = "#contact";

export const navLinks = [
  { label: "Approach", href: "#approach" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: contactHref },
];

export type Project = {
  name: string;
  trade: string;
  summary: string;
  url: string;
  image?: string;
};

export const projects: Project[] = [
  {
    name: "SparkClean",
    trade: "Home and commercial cleaning",
    summary: "A friendly, straightforward site that guides visitors from the cleaning services to a quote request.",
    url: "https://sparkclean-demo.pages.dev/",
    image: "/projects/sparkclean.png",
  },
  {
    name: "Prime Plumbing",
    trade: "Residential and commercial plumbing",
    summary: "A service site with clear calls to action, a detailed service list and answers to common questions.",
    url: "https://plumber-demo-1wf.pages.dev/",
    image: "/projects/prime-plumber.png",
  },
];

export const services = [
  {
    slug: "business-websites",
    title: "Business Websites",
    description: "Give your business a professional online presence that builds credibility and makes it easy for customers to reach you.",
    examples: ["Business websites", "Service websites", "Company websites"],
  },
  {
    slug: "landing-pages",
    title: "Landing Pages",
    description: "Focused, compelling pages designed to communicate your offer and encourage visitors to take action.",
    examples: ["Lead generation", "Campaign pages", "Product pages"],
  },
  {
    slug: "ecommerce-websites",
    title: "E-commerce Websites",
    description: "Create a seamless online shopping experience that presents your products and makes purchasing simple.",
    examples: ["Online stores", "Product catalogues", "Shopping experiences"],
  },
  {
    slug: "website-redesign",
    title: "Website Redesign",
    description: "Transform an outdated or ineffective website into a modern, responsive and professional experience.",
    examples: ["Visual redesign", "Mobile optimization", "UX improvements"],
  },
];