import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, FileText, Home, BarChart3, Key, Scale, Users, Ruler, type LucideIcon } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { articles, type Article } from "@/content/articles";
import { APP_URL, absoluteUrl, breadcrumbSchema } from "@/lib/seo";

const icons: Record<Article["icon"], LucideIcon> = {
  home: Home,
  chart: BarChart3,
  file: FileText,
  book: BookOpen,
  key: Key,
  scale: Scale,
  users: Users,
  ruler: Ruler,
};

export default function Recursos() {
  return (
    <>
      <Seo
        title="Guias de Avaliação Imobiliária, CMA e Preço | AvaLuz"
        description="Guias práticos para corretores: como avaliar um imóvel, o que é CMA, como precificar, calcular aluguel, PTAM e relatório de avaliação em PDF."
        path="/recursos"
        jsonLd={[
          {
            "@type": "CollectionPage",
            name: "Recursos e guias de avaliação imobiliária",
            inLanguage: "pt-BR",
            hasPart: articles.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: absoluteUrl(`/recursos/${a.slug}`) })),
          },
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Recursos", path: "/recursos" },
          ]),
        ]}
      />

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-16">
          <div className="container max-w-5xl">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                Recursos AvaLuz
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
                Aprenda sobre <span className="text-primary">Avaliação Imobiliária</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Guias, artigos e dicas para corretores que querem dominar avaliação de imóveis, CMA e precificação.
              </p>
            </div>

            <section className="mb-12 max-w-3xl mx-auto text-center" aria-labelledby="recursos-por-onde-comecar">
              <h2 id="recursos-por-onde-comecar" className="text-2xl font-heading font-bold text-foreground mb-3">
                Por onde começar
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Se você é corretor e quer chegar à visita com um preço defendido por dados, comece pelo guia <Link to="/recursos/o-que-e-cma" className="text-primary hover:underline">o que é CMA</Link>, que explica a análise comparativa de mercado, e siga para <Link to="/recursos/como-avaliar-um-imovel" className="text-primary hover:underline">como avaliar um imóvel</Link>.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Para conversar com o proprietário, veja <Link to="/recursos/como-justificar-o-preco-ao-proprietario" className="text-primary hover:underline">como justificar o preço</Link> e o modelo de <Link to="/recursos/relatorio-de-avaliacao-imobiliaria-pdf" className="text-primary hover:underline">relatório de avaliação em PDF</Link>. Todos os guias são gratuitos e escritos para o dia a dia de quem vende e aluga imóveis. Quando quiser aplicar o que aprendeu, a AvaLuz calcula o valor de venda, o valor de aluguel, o estudo de mercado (CMA) e o relatório em PDF em poucos segundos, com os dados do imóvel que você informar. Cada guia traz passo a passo, tabelas de referência e exemplos práticos, com links para os conteúdos relacionados.
              </p>
            </section>

            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              {articles.map((article) => {
                const Icon = icons[article.icon];
                return (
                  <article
                    key={article.slug}
                    className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <Clock className="w-4 h-4" aria-hidden="true" />
                        {article.readTime} de leitura
                      </div>
                    </div>

                    <h2 className="text-lg font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      <Link to={`/recursos/${article.slug}`}>{article.title}</Link>
                    </h2>

                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{article.description}</p>

                    <Link
                      to={`/recursos/${article.slug}`}
                      className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all"
                      aria-label={`Ler artigo: ${article.title}`}
                    >
                      Ler artigo
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </article>
                );
              })}
            </div>

            <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-8 text-center">
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-primary-foreground mb-3">
                Coloque a teoria em prática
              </h2>
              <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto">
                Gere avaliação, valor de aluguel, estudo de mercado (CMA) e relatório em PDF em segundos com a AvaLuz.
              </p>
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold" asChild>
                <a href={APP_URL}>
                  Criar conta grátis
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
