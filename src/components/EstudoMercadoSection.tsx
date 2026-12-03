import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { motion } from "framer-motion";
import { BookOpen, ImagePlus, Lock, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SlideStage } from "@/components/estudo/SlideStage";
import { EstudoCompletoModal } from "@/components/estudo/EstudoCompletoModal";
import { SLIDES, type BrandInfo } from "@/components/estudo/Slides";
import { COLOR_PRESETS, DEFAULT_COLOR, FONT_PAIRS, loadFontPair, type FontPair } from "@/components/estudo/theme";
import defaultCover from "@/assets/estudo/capa.webp";
import defaultProperty from "@/assets/estudo/imovel.webp";

const ACCEPTED = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];
const MAX_BYTES = 5 * 1024 * 1024;

/** Guarda uma imagem escolhida pelo visitante como URL local (blob). Nada é enviado a servidor. */
function useLocalImage() {
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );

  const onPick = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!ACCEPTED.includes(file.type)) {
      setError("Use uma imagem PNG, JPG, WebP ou SVG.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("A imagem passa de 5 MB. Escolha uma menor.");
      return;
    }
    setError(null);
    setUrl(URL.createObjectURL(file));
  };

  const clear = () => {
    setError(null);
    setUrl(null);
  };

  return { url, error, onPick, clear };
}

function UploadRow({
  label,
  icon: Icon,
  image,
  hint,
}: {
  label: string;
  icon: typeof Upload;
  image: ReturnType<typeof useLocalImage>;
  hint: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div>
      <Label className="mb-2 block text-sm font-semibold text-foreground">{label}</Label>
      <input ref={ref} type="file" accept={ACCEPTED.join(",")} className="hidden" onChange={image.onPick} aria-label={label} />
      <div className="flex items-center gap-2">
        <Button type="button" variant="outline" size="sm" className="min-h-[44px] flex-1 justify-start gap-2" onClick={() => ref.current?.click()}>
          <Icon className="h-4 w-4" />
          {image.url ? "Trocar" : "Enviar"} {hint}
        </Button>
        {image.url && (
          <Button type="button" variant="ghost" size="icon" className="h-11 w-11" onClick={image.clear} aria-label={`Remover ${label.toLowerCase()}`}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
      {image.error && (
        <p role="alert" className="mt-1.5 text-xs text-destructive">
          {image.error}
        </p>
      )}
    </div>
  );
}

export function EstudoMercadoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [color, setColor] = useState(DEFAULT_COLOR);
  const [font, setFont] = useState<FontPair>(FONT_PAIRS[0]);
  const [name, setName] = useState("Imobiliária Demo AvaLuz");
  const [creci, setCreci] = useState("CRECI 9999-DF");
  const [modalOpen, setModalOpen] = useState(false);
  const logo = useLocalImage();
  const photo = useLocalImage();

  // carrega a fonte padrão do estudo só quando a seção está perto da tela
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      loadFontPair(FONT_PAIRS[0]);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadFontPair(FONT_PAIRS[0]);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pickFont = (pair: FontPair) => {
    loadFontPair(pair);
    setFont(pair);
  };

  const brand: BrandInfo = {
    name: name.trim() || "Sua imobiliária",
    creci: creci.trim() || "CRECI",
    logoUrl: logo.url,
    coverPhoto: photo.url ?? defaultCover,
    propertyPhoto: photo.url ?? defaultProperty,
  };

  const isPreset = COLOR_PRESETS.some((p) => p.hex.toLowerCase() === color.toLowerCase());

  return (
    <section
      id="estudo-de-mercado"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-16 sm:py-20 md:py-28"
      aria-labelledby="estudo-heading"
    >
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-14"
        >
          <h2 id="estudo-heading" className="mb-3 font-heading text-2xl font-bold text-foreground sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
            O estudo de mercado que <span className="text-accent">justifica a sua comissão</span>
          </h2>
          <div className="mx-auto mb-4 h-1 w-16 rounded-full bg-accent sm:mb-6 sm:w-20" />
          <p className="px-2 text-base text-muted-foreground sm:text-lg">
            Mostre ao proprietário como o preço foi pensado: amostras reais, comparativos e três faixas de aderência. Personalize abaixo e veja o estudo com a cara da sua imobiliária.
          </p>
        </motion.div>

        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8">
          <div className="min-w-0">
            <SlideStage brand={brand} theme={{ color, font }} index={index} onIndexChange={setIndex} />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1" role="tablist" aria-label="Slides do estudo">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Slide ${i + 1}: ${s.title}`}
                    onClick={() => setIndex(i)}
                    className="flex h-9 w-6 items-center justify-center"
                  >
                    <span className={`block h-2 rounded-full transition-all ${i === index ? "w-6 bg-accent" : "w-2 bg-slate-300 hover:bg-slate-400"}`} />
                  </button>
                ))}
              </div>
              <p className="text-sm font-medium text-muted-foreground" aria-live="polite">
                {index + 1}/{SLIDES.length} · {SLIDES[index].title}
              </p>
            </div>
          </div>

          <aside className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] sm:p-6" aria-label="Personalizar o estudo">
            <h3 className="mb-1 font-heading text-lg font-bold text-foreground">Personalize com a sua marca</h3>
            <p className="mb-5 text-sm text-muted-foreground">As mudanças aparecem na hora no estudo ao lado.</p>

            <div className="space-y-5">
              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-foreground">Cor principal</legend>
                <div className="flex flex-wrap items-center gap-2.5">
                  {COLOR_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setColor(p.hex)}
                      aria-label={p.label}
                      aria-pressed={color.toLowerCase() === p.hex.toLowerCase()}
                      title={p.label}
                      className={`h-9 w-9 rounded-full ring-offset-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        color.toLowerCase() === p.hex.toLowerCase() ? "ring-2 ring-foreground" : "ring-1 ring-black/10 hover:scale-110"
                      }`}
                      style={{ background: p.hex }}
                    />
                  ))}
                  <label
                    className={`relative flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-medium text-foreground transition hover:bg-muted focus-within:ring-2 focus-within:ring-accent ${
                      isPreset ? "border-border" : "border-foreground"
                    }`}
                  >
                    <span className="h-4 w-4 rounded-full ring-1 ring-black/10" style={{ background: color }} />
                    Outra
                    <input
                      type="color"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      aria-label="Escolher outra cor"
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                  </label>
                </div>
              </fieldset>

              <UploadRow label="Logo da imobiliária" icon={Upload} image={logo} hint="logo" />
              <UploadRow label="Foto do imóvel" icon={ImagePlus} image={photo} hint="foto" />

              <fieldset>
                <legend className="mb-2 text-sm font-semibold text-foreground">Tipografia</legend>
                <div className="grid grid-cols-2 gap-2">
                  {FONT_PAIRS.map((pair) => (
                    <button
                      key={pair.id}
                      type="button"
                      onClick={() => pickFont(pair)}
                      aria-pressed={font.id === pair.id}
                      className={`min-h-[44px] rounded-lg border px-3 py-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        font.id === pair.id ? "border-accent bg-accent/10" : "border-border hover:bg-muted"
                      }`}
                    >
                      <span className="block text-base font-bold leading-tight text-foreground" style={{ fontFamily: `"${pair.heading}", system-ui, sans-serif` }}>
                        Aa
                      </span>
                      <span className="block text-xs text-muted-foreground">{pair.label}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-3">
                <div>
                  <Label htmlFor="estudo-nome" className="mb-1.5 block text-sm font-semibold text-foreground">
                    Nome da imobiliária
                  </Label>
                  <Input id="estudo-nome" value={name} maxLength={36} onChange={(e) => setName(e.target.value)} className="min-h-[44px]" />
                </div>
                <div>
                  <Label htmlFor="estudo-creci" className="mb-1.5 block text-sm font-semibold text-foreground">
                    CRECI
                  </Label>
                  <Input id="estudo-creci" value={creci} maxLength={24} onChange={(e) => setCreci(e.target.value)} className="min-h-[44px]" />
                </div>
              </div>
            </div>

            <p className="mt-5 flex items-start gap-2 text-xs text-muted-foreground">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Seu logo e sua foto ficam só neste navegador. Nada é enviado nem salvo.
            </p>
          </aside>
        </div>

        <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-3 text-center sm:mt-14">
          <Button
            type="button"
            size="lg"
            onClick={() => setModalOpen(true)}
            className="btn-glow-accent min-h-[52px] gap-2 bg-accent px-8 text-base font-semibold text-accent-foreground hover:bg-accent/90"
          >
            <BookOpen className="h-5 w-5" />
            Ver estudo completo
          </Button>
          <p className="text-sm text-muted-foreground">Exemplo de estudo com 29 páginas: 20 imóveis comparáveis, mapa, gráficos e plano de venda.</p>
        </div>
      </div>

      <EstudoCompletoModal open={modalOpen} onOpenChange={setModalOpen} />
    </section>
  );
}
