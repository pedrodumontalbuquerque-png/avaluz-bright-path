import { Link, useParams } from "react-router-dom";
import { ArrowRight, ChevronRight, Clock } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Seo } from "@/components/Seo";
import { RichText } from "@/components/RichText";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/NotFound";
import { articles, getArticle, type Block } from "@/content/articles";
import { APP_URL, DEFAULT_OG_IMAGE, ORG_ID, SITE_URL, absoluteUrl, breadcrumbSchema } from "@/lib/seo";

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case "p":
      return (
        <p key={i} className="text-base sm:text-lg leading-relaxed text-foreground/85 mb-5">
          <RichText text={block.text} />
        </p>
      );
    case "h2":
      return (
        <h2 key={i} className="text-2xl sm:text-3xl font-heading font-bold text-foreground mt-12 mb-4">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 key={i} className="text-xl font-heading font-semibold text-foreground mt-8 mb-3">
          {block.text}
        </h3>
      );
    case "ul":
      return (
        <ul key={i} className="list-disc pl-6 space-y-2 mb-6 text-base sm:text-lg leading-relaxed text-foreground/85 marker:text-accent">
          {block.items.map((item, j) => (
            <li key={j}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={i} className="list-decimal pl-6 space-y-2 mb-6 text-base sm:text-lg leading-relaxed text-foreground/85 marker:font-semibold marker:text-primary">
          {block.items.map((item, j) => (
            <li key={j}>
              <RichText text={item} />
            </li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <aside key={i} className="my-8 rounded-xl border border-primary/20 bg-primary/5 p-5 sm:p-6">
          <p className="font-heading font-semibold text-primary mb-1">{block.title}</p>
          <p className="text-base leading-relaxed text-foreground/85">
            <RichText text={block.text} />
          </p>
        </aside>
      );
    case "table":
      return (
        <div key={i} className="my-8 overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="bg-muted/60">
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 font-heading font-semibold text-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-border">
                  {row.map((cell, c) => (
                    <td key={c} className="px-4 py-3 align-top text-foreground/85">
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default function Artigo() {
  const { slug = "" } = useParams();
  const article = getArticle(slug);

  if (!article) return <NotFound />;

  const path = `/recursos/${article.slug}`;
  const related = article.related
    .map((s) => articles.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      <Seo
        title={`${article.seoTitle} | AvaLuz`}
        description={article.description}
        path={path}
        type="article"
        publishedTime={article.datePublished}
        modifiedTime={article.dateModified}
        jsonLd={[
          {
            "@type": "BlogPosting",
            "@id": `${absoluteUrl(path)}#article`,
            headline: article.title,
            description: article.description,
            inLanguage: "pt-BR",
            image: DEFAULT_OG_IMAGE,
            datePublished: article.datePublished,
            dateModified: article.dateModified,
            mainEntityOfPage: absoluteUrl(path),
            author: { "@type": "Organization", name: "Equipe AvaLuz", url: `${SITE_URL}/` },
            publisher: { "@id": ORG_ID },
          },
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Recursos", path: "/recursos" },
            { name: article.title, path },
          ]),
        ]}
      />

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-16">
          <article className="container max-w-3xl">
            <nav aria-label="Você está em" className="mb-6 text-sm text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-1">
                <li>
                  <Link to="/" className="hover:text-primary">Início</Link>
                </li>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
                <li>
                  <Link to="/recursos" className="hover:text-primary">Recursos</Link>
                </li>
              </ol>
            </nav>

            <header className="mb-10">
              <h1 className="text-3xl sm:text-4xl md:text-[2.5rem] font-heading font-bold text-foreground leading-tight mb-4">
                {article.title}
              </h1>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                <span>Por Equipe AvaLuz</span>
                <span aria-hidden="true">•</span>
                <time dateTime={article.dateModified}>Atualizado em {formatDate(article.dateModified)}</time>
                <span aria-hidden="true">•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  {article.readTime} de leitura
                </span>
              </p>
            </header>

            <div>{article.blocks.map(renderBlock)}</div>

            <section className="mt-14 rounded-2xl bg-gradient-to-br from-primary to-primary-dark p-8 text-center">
              <h2 className="text-2xl font-heading font-bold text-primary-foreground mb-2">
                Avalie imóveis em segundos com a AvaLuz
              </h2>
              <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto">
                Valor de venda, valor de aluguel, estudo de mercado (CMA) e relatório em PDF para o seu cliente. Comece grátis.
              </p>
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold" asChild>
                <a href={APP_URL}>
                  Criar conta grátis
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
            </section>

            {related.length > 0 && (
              <section className="mt-14" aria-labelledby="related-heading">
                <h2 id="related-heading" className="text-xl font-heading font-bold text-foreground mb-4">
                  Continue lendo
                </h2>
                <ul className="grid gap-4 sm:grid-cols-3">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link
                        to={`/recursos/${r.slug}`}
                        className="block h-full rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
                      >
                        <span className="font-heading font-semibold text-foreground text-sm leading-snug">{r.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>
        </main>
        <Footer />
      </div>
    </>
  );
}
