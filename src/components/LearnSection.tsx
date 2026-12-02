import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { articles } from "@/content/articles";

// Bloco de links internos na home: distribui autoridade para os guias e responde a buscas informacionais.
const featured = ["o-que-e-cma", "como-avaliar-um-imovel", "como-precificar-um-imovel", "relatorio-de-avaliacao-imobiliaria-pdf"];

export function LearnSection() {
  const items = featured
    .map((slug) => articles.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <section className="py-16 sm:py-20 bg-background" aria-labelledby="learn-heading">
      <div className="container max-w-5xl">
        <div className="text-center mb-10">
          <h2 id="learn-heading" className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
            Guias para <span className="text-primary">avaliar e precificar melhor</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Conteúdo prático para corretores sobre avaliação de imóveis, CMA e relatórios.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {items.map((a) => (
            <li key={a.slug}>
              <Link
                to={`/recursos/${a.slug}`}
                className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-lg"
              >
                <span className="font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {a.title}
                </span>
                <span className="text-sm text-muted-foreground leading-relaxed mb-4">{a.description}</span>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-primary">
                  Ler guia <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="text-center mt-8">
          <Link to="/recursos" className="text-primary font-medium hover:underline">
            Ver todos os guias e artigos →
          </Link>
        </p>
      </div>
    </section>
  );
}
