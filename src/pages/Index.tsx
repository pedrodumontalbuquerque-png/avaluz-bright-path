import { Seo } from "@/components/Seo";
import { LearnSection } from "@/components/LearnSection";
import { APP_URL, SITE_URL, ORG_ID, SOFTWARE_ID, WEBSITE_ID, organizationSchema, websiteSchema } from "@/lib/seo";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorks } from "@/components/HowItWorks";
import { EstudoMercadoSection } from "@/components/EstudoMercadoSection";
import { BenefitsSection } from "@/components/BenefitsSection";
import { WhySection } from "@/components/WhySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { PricingSection } from "@/components/PricingSection";
import { GlossarySection } from "@/components/GlossarySection";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";


const faqSchema = {
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Como funciona a avaliação de imóvel na AvaLuz?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Você cadastra os dados do imóvel (CEP, metragem, quartos, características) e em segundos recebe a avaliação com valor estimado, valor de aluguel, comparativos da região (CMA) e um PDF profissional pronto para enviar ao cliente."
      }
    },
    {
      "@type": "Question",
      "name": "O que é CMA (Análise Comparativa de Mercado) e como ajuda na venda?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CMA é a Análise Comparativa de Mercado que cruza dados de imóveis similares vendidos e à venda na região. Mostra preço por m², faixa de valor e tendências. Com esses dados, você justifica o preço ao cliente com credibilidade e fecha mais vendas."
      }
    },
    {
      "@type": "Question",
      "name": "Como gerar relatório de avaliação imobiliária em PDF?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Após a avaliação, a AvaLuz gera automaticamente um PDF profissional com logo, dados do imóvel, valor estimado, valor de aluguel, comparativos de mercado (CMA) e análise completa. Você pode baixar ou compartilhar diretamente com seu cliente."
      }
    },
    {
      "@type": "Question",
      "name": "A AvaLuz serve para precificação de imóvel para venda e aluguel?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sim! A AvaLuz calcula tanto o valor de venda quanto o valor de aluguel estimado do imóvel, além da rentabilidade. Tudo baseado em dados reais de mercado da região."
      }
    },
    {
      "@type": "Question",
      "name": "A AvaLuz é fácil de usar para corretores?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sim! A plataforma foi desenvolvida pensando na rotina corrida do corretor. Interface limpa, poucos campos para preencher e resultado em segundos. Se você sabe usar WhatsApp, sabe usar AvaLuz."
      }
    },
    {
      "@type": "Question",
      "name": "Como meus dados são usados? (LGPD)",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Seguimos a LGPD. Seus dados e os dados dos imóveis são usados apenas para análises, relatórios e melhoria da plataforma, sempre com segurança e consentimento. Você pode solicitar revisão ou exclusão a qualquer momento."
      }
    },
    {
      "@type": "Question",
      "name": "Tenho 90 dias de garantia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sim! Você tem 90 dias de garantia para testar a plataforma. Se não fizer sentido para você, pode cancelar sem multas ou burocracia."
      }
    }
  ]
};


const monthly = (price: string) => ({
  "@type": "UnitPriceSpecification",
  price,
  priceCurrency: "BRL",
  billingDuration: "P1M",
  unitCode: "MON",
});

// Valores e planos espelham a seção de preços (PricingSection). Atualize os dois juntos.
const homeSchema = [
  organizationSchema,
  websiteSchema,
  {
    // Service (e não SoftwareApplication): o Google exige aggregateRating/review para software, e não há avaliações verificáveis.
    "@type": "Service",
    "@id": SOFTWARE_ID,
    name: "AvaLuz",
    serviceType: "Software de avaliação imobiliária e estudo de mercado (CMA)",
    category: "Software como serviço (SaaS) para corretores e imobiliárias",
    areaServed: { "@type": "Country", name: "Brasil" },
    audience: { "@type": "Audience", audienceType: "Corretores de imóveis e imobiliárias" },
    inLanguage: "pt-BR",
    url: `${SITE_URL}/`,
    description:
      "Plataforma de avaliação imobiliária para corretores: avaliação de imóveis em segundos, valor de aluguel, estudo de mercado (CMA) com comparativos por m² e relatório profissional em PDF.",
    provider: { "@id": ORG_ID },
    offers: [
      { "@type": "Offer", name: "Grátis", price: "0", priceCurrency: "BRL", url: APP_URL, description: "Valor do imóvel e valor do aluguel para experimentar" },
      { "@type": "Offer", name: "Profissional", price: "97", priceCurrency: "BRL", url: APP_URL, priceSpecification: monthly("97"), description: "80 créditos mensais para corretores ativos" },
      { "@type": "Offer", name: "Broker", price: "497.90", priceCurrency: "BRL", url: APP_URL, priceSpecification: monthly("497.90"), description: "500 créditos mensais para time de até 8 pessoas" },
      { "@type": "Offer", name: "Imobiliária", price: "997", priceCurrency: "BRL", url: APP_URL, priceSpecification: monthly("997"), description: "1.200 créditos mensais para equipes de até 15 pessoas" },
    ],
  },
  {
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: `${SITE_URL}/`,
    name: "AvaLuz | Avaliação de Imóveis Online e CMA para Corretores",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": SOFTWARE_ID },
    inLanguage: "pt-BR",
  },
  faqSchema,
];

const Index = () => {
  return (
    <>
      <Seo
        title="Avaliação de Imóveis Online e CMA para Corretores | AvaLuz"
        description="Faça avaliação de imóveis em segundos: valor de venda e aluguel, estudo de mercado (CMA) e relatório em PDF para corretores e imobiliárias. Comece grátis."
        path="/"
        jsonLd={homeSchema}
      />
      
      <div className="min-h-screen">
        <Header />
        <main>
          <HeroSection />
          <HowItWorks />
          <EstudoMercadoSection />
          <BenefitsSection />
          <WhySection />
          <TestimonialsSection />
          <PricingSection />
          <GlossarySection />
          <LearnSection />
          <FAQSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;