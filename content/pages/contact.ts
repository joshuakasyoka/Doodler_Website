import type { PageInput } from "@/lib/content/schemas/site";

export const contact = {
  path: "/contact",
  title: "Contact | Doodler",
  description: "Mail Doodler op hallo@doodler.app of kom langs op Zeeburgerdijk 557 in Amsterdam.",
  sections: [
    {
      type: "page-intro",
      sign: "envelope",
      eyebrow: "Contact",
      heading: "Neem *contact* op",
    },
    {
      type: "contact",
      email: "hallo@doodler.app",
      address: ["Zeeburgerdijk 557", "1095 AE Amsterdam"],
    },
  ],
} satisfies PageInput;
