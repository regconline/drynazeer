export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  points: string[];
  icon: "stethoscope" | "heartPulse" | "users" | "bandage" | "clipboard";
};

/** Services exactly as advertised on the practice signage. Do not add unconfirmed services. */
export const services: Service[] = [
  {
    slug: "general-consultations",
    title: "General Consultations",
    short: "Medical consultations and assessment of common health concerns.",
    description:
      "General medical consultations for patients of all ages, with a careful assessment of common health concerns, clear explanations and an appropriate plan of care, including referral where needed.",
    points: ["Assessment of everyday illnesses and symptoms", "Clear explanation of findings", "Referral to other healthcare providers when appropriate"],
    icon: "stethoscope",
  },
  {
    slug: "chronic-disease-management",
    title: "Chronic Disease Management",
    short: "Ongoing assessment and management support for chronic conditions.",
    description:
      "Ongoing assessment and management support for patients living with chronic health conditions, with regular follow-up to help you understand and look after your health over time.",
    points: ["Regular follow-up consultations", "Monitoring and review of your condition", "Guidance on medication and lifestyle"],
    icon: "heartPulse",
  },
  {
    slug: "womens-and-childrens-health",
    title: "Women's & Children's Health",
    short: "Healthcare addressing the needs of women and children.",
    description:
      "Healthcare services addressing women's and children's health needs, delivered with sensitivity, privacy and a family-friendly approach.",
    points: ["Consultations for women's health concerns", "Care for babies, children and teenagers", "A calm, family-friendly environment"],
    icon: "users",
  },
  {
    slug: "minor-procedures-and-wound-care",
    title: "Minor Procedures & Wound Care",
    short: "Care of minor injuries and wounds, plus available minor procedures.",
    description:
      "Assessment and appropriate care of minor injuries and wounds, as well as available minor procedures. Please call the practice to confirm whether a specific procedure is offered.",
    points: ["Assessment of minor injuries", "Wound cleaning, dressing and follow-up", "Available minor procedures — call to confirm"],
    icon: "bandage",
  },
  {
    slug: "medicals",
    title: "Medical Examinations & Medicals",
    short: "Driver's, employment and workplace, and school medicals.",
    description: "Medical examinations and certificates for common administrative and fitness requirements.",
    points: ["Driver's medicals", "Employment and workplace medicals", "School medicals"],
    icon: "clipboard",
  },
];
