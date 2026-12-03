// Fonte única de verdade para dados de SEO. Também é lida pelo script de prerender (scripts/prerender.mjs).

/** Domínio canônico: o mesmo que o site realmente serve (apex redireciona para www). */
export const SITE_URL = "https://www.avaluz.com.br";
export const APP_URL = "https://avaluz.app/auth/signin";
export const SITE_NAME = "AvaLuz";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const CONTACT_EMAIL = "contato@avaluz.com.br";
export const CONTACT_PHONE = "+55-61-98284-2802";
export const INSTAGRAM_URL = "https://www.instagram.com/avaluzbrasil/";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SOFTWARE_ID = `${SITE_URL}/#software`;

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path === "/" ? "/" : path.replace(/\/+$/, "")}`;

export const organizationSchema = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: "AvaLuz Avaliação Imobiliária",
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo-avaluz.png`,
    width: 500,
    height: 500,
  },
  image: DEFAULT_OG_IMAGE,
  description:
    "AvaLuz é uma plataforma de avaliação imobiliária que oferece estudo de mercado (CMA), precificação de imóveis e relatórios profissionais em PDF para corretores e imobiliárias.",
  email: CONTACT_EMAIL,
  telephone: CONTACT_PHONE,
  areaServed: { "@type": "Country", name: "Brasil" },
  sameAs: [INSTAGRAM_URL],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      availableLanguage: ["Portuguese"],
      areaServed: "BR",
    },
  ],
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  description: "Plataforma de avaliação imobiliária com estudo de mercado (CMA) e relatórios em PDF",
  publisher: { "@id": ORG_ID },
  inLanguage: "pt-BR",
};

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});
