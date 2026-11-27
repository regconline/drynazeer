import type { Metadata } from "next";
import { site } from "./site";

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | ${site.shortName}`, description, url, siteName: site.name, locale: "en_ZA", type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: site.name }] },
    twitter: { card: "summary_large_image", title: `${title} | ${site.shortName}`, description, images: ["/og-image.jpg"] },
  };
}

export function practiceJsonLd() {
  const address = {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.province,
    addressCountry: site.address.countryCode,
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalClinic", "LocalBusiness"],
        "@id": `${site.url}/#practice`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/logo-mark.png`,
        image: `${site.url}/images/practice-signage.jpg`,
        description: site.description,
        telephone: site.phone.tel,
        address,
        areaServed: ["Havenside", "Durban", "Chatsworth"],
        medicalSpecialty: "PrimaryCare",
        isAcceptingNewPatients: true,
        openingHoursSpecification: [
          { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
        ],
        availableService: [
          "General Consultations",
          "Chronic Disease Management",
          "Women's and Children's Health",
          "Minor Procedures and Wound Care",
          "Driver's, Employment and School Medicals",
        ].map((name) => ({ "@type": "MedicalProcedure", name })),
      },
      {
        "@type": "Physician",
        "@id": `${site.url}/#physician`,
        name: site.doctor,
        honorificSuffix: site.qualifications,
        url: `${site.url}/about`,
        telephone: site.phone.tel,
        address,
        medicalSpecialty: "PrimaryCare",
        worksFor: { "@id": `${site.url}/#practice` },
      },
    ],
  };
}
