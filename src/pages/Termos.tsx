import { Seo } from "@/components/Seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Termos = () => {
  return (
    <>
      <Seo title="Termos de Uso | AvaLuz" description="Termos de Uso da plataforma AvaLuz: descrição do serviço, regras de uso, limitação de responsabilidade, pagamentos e cancelamentos." path="/termos" />
      
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-16">
          <div className="container max-w-4xl">
            <Link to="/">
              <Button variant="ghost" className="mb-8 gap-2">
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </Button>
            </Link>

            <h1 className="text-4xl font-heading font-bold text-foreground mb-8">
              Termos de Uso
            </h1>

            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground mb-6">
                Última atualização: {new Date().toLocaleDateString('pt-BR')}
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">
                  1. Aceitação dos Termos
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Ao acessar e usar a plataforma AvaLuz, você concorda em cumprir e estar vinculado a estes Termos de Uso. Se você não concordar com qualquer parte destes termos, não poderá acessar ou usar nossos serviços.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">
                  2. Descrição do Serviço
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  AvaLuz é uma plataforma de avaliações imobiliárias que utiliza tecnologia para fornecer estimativas de valor de imóveis, análises comparativas de mercado (CMA) e relatórios profissionais em formato PDF.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">
                  3. Uso da Plataforma
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Você concorda em:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Fornecer informações precisas e verdadeiras</li>
                  <li>Manter a confidencialidade de sua conta</li>
                  <li>Não usar a plataforma para fins ilegais</li>
                  <li>Não compartilhar sua conta com terceiros</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">
                  4. Limitação de Responsabilidade
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  As avaliações fornecidas pela AvaLuz são estimativas baseadas em dados de mercado e não constituem laudos oficiais de avaliação. A AvaLuz não se responsabiliza por decisões tomadas com base nas informações fornecidas pela plataforma.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">
                  5. Pagamentos e Cancelamentos
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Os planos pagos são cobrados mensalmente. Você pode cancelar sua assinatura a qualquer momento, mantendo acesso até o fim do período pago. Não há multas por cancelamento.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">
                  Resumo em linguagem simples
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Este resumo não substitui os termos acima, mas ajuda a entender o essencial antes de criar sua conta na AvaLuz.
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>A AvaLuz entrega estimativas de valor de venda e de aluguel, estudo de mercado (CMA) e relatórios em PDF para corretores e imobiliárias.</li>
                  <li>As estimativas se baseiam em dados de mercado e não são laudos oficiais de avaliação. Use-as como apoio à sua análise profissional.</li>
                  <li>Cada conta é pessoal: mantenha seus dados de acesso em sigilo e não compartilhe o login com terceiros.</li>
                  <li>Os planos pagos são mensais. Você pode cancelar quando quiser e continua com acesso até o fim do período já pago, sem multa.</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">
                  Páginas relacionadas
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Veja como tratamos seus dados na <Link to="/privacidade" className="text-primary hover:underline">Política de Privacidade</Link>, conheça os <Link to="/#planos" className="text-primary hover:underline">planos e preços</Link>, leia os <Link to="/recursos" className="text-primary hover:underline">guias de avaliação imobiliária</Link> ou fale com a equipe na página de <Link to="/contato" className="text-primary hover:underline">contato</Link>.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-heading font-semibold text-foreground mb-4">
                  6. Contato
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Para dúvidas sobre estes termos, entre em contato pelo email: contato@avaluz.com.br
                </p>
              </section>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Termos;
