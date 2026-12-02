import { Helmet } from "react-helmet";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "@/lib/seo";

type SeoProps = {
  title: string;
  description: string;
  /** Caminho da rota, ex.: "/recursos". Gera canonical e og:url absolutos. */
  path: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  /** Objetos JSON-LD; são combinados num único @graph. */
  jsonLd?: Record<string, unknown>[];
  publishedTime?: string;
  modifiedTime?: string;
};

export function Seo({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noindex = false,
  jsonLd,
  publishedTime,
  modifiedTime,
}: SeoProps) {
  const url = absoluteUrl(path);
  const graph = jsonLd?.length
    ? JSON.stringify({ "@context": "https://schema.org", "@graph": jsonLd })
    : null;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"} />
      {!noindex && <link rel="canonical" href={url} />}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="AvaLuz: avaliação imobiliária, estudo de mercado (CMA) e relatório em PDF" />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {graph && <script type="application/ld+json">{graph}</script>}
    </Helmet>
  );
}
