import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { articles } from "@/content/articles";

const NotFound = () => (
  <>
    <Seo
      title="Página não encontrada | AvaLuz"
      description="A página que você procurou não existe ou foi movida. Volte para a AvaLuz e continue sua avaliação imobiliária."
      path="/404"
      noindex
    />
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-32 pb-20">
        <div className="container max-w-2xl text-center">
          <p className="text-sm font-semibold text-accent mb-2">Erro 404</p>
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4">Página não encontrada</h1>
          <p className="text-lg text-muted-foreground mb-8">
            O endereço pode ter mudado ou nunca ter existido. Que tal começar por um destes caminhos?
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
            <Button asChild>
              <Link to="/">Ir para a página inicial</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/recursos">Ver guias e artigos</Link>
            </Button>
          </div>
          <ul className="text-left space-y-2">
            {articles.slice(0, 4).map((a) => (
              <li key={a.slug}>
                <Link to={`/recursos/${a.slug}`} className="text-primary hover:underline">
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  </>
);

export default NotFound;
