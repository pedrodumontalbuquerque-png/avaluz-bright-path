import type { CSSProperties, ReactNode } from "react";
import { AVG_M2, HISTORY, RANGE, SAMPLES, SUBJECT, brl, m2, type Sample } from "./data";
import { initials } from "./theme";

/** Tamanho "de papel" dos slides: tudo é desenhado em 1280×720 e escalado para caber na tela. */
export const SLIDE_W = 1280;
export const SLIDE_H = 720;

export interface BrandInfo {
  name: string;
  creci: string;
  logoUrl: string | null;
  /** Foto da capa e foto do slide "O seu imóvel" (quando o corretor envia uma, as duas usam a mesma). */
  coverPhoto: string;
  propertyPhoto: string;
}

const BRAND = "var(--brand)";
const INK = "var(--brand-ink)";
const SOFT = "var(--brand-soft)";
const LIGHT = "var(--brand-light)";
const SPOT = "var(--spot)";
const HEAD = "var(--f-head), system-ui, sans-serif";
const MUTED = "#74747a";

const upper: CSSProperties = { textTransform: "uppercase" };

/* ───────────── peças reutilizáveis ───────────── */

function LogoChip({ brand, size }: { brand: BrandInfo; size: number }) {
  if (brand.logoUrl) {
    return (
      <span
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: "#fff",
          boxShadow: "inset 0 0 0 1px rgba(0,0,0,.08)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          overflow: "hidden",
        }}
      >
        <img
          src={brand.logoUrl}
          alt=""
          draggable={false}
          style={{ width: "78%", height: "78%", objectFit: "contain" }}
        />
      </span>
    );
  }
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: BRAND,
        color: INK,
        fontFamily: HEAD,
        fontWeight: 700,
        fontSize: size * 0.4,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {initials(brand.name)}
    </span>
  );
}

function Eyebrow({ children, color = BRAND }: { children: ReactNode; color?: string }) {
  return (
    <div
      style={{
        ...upper,
        display: "flex",
        alignItems: "center",
        gap: 9,
        fontFamily: HEAD,
        fontWeight: 700,
        fontSize: 15,
        letterSpacing: "0.2em",
        color,
      }}
    >
      <span style={{ width: 9, height: 9, borderRadius: "50%", background: color }} />
      {children}
    </div>
  );
}

function Title({ children, size = 42, style }: { children: ReactNode; size?: number; style?: CSSProperties }) {
  return (
    <h3
      style={{
        ...upper,
        margin: 0,
        fontFamily: HEAD,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.08,
        color: "#111",
        ...style,
      }}
    >
      {children}
    </h3>
  );
}

function Card({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ background: "#fff", borderRadius: 6, ...style }}>{children}</div>;
}

function Frame({
  children,
  brand,
  page,
  total,
}: {
  children: ReactNode;
  brand: BrandInfo;
  page: number;
  total: number;
}) {
  return (
    <div
      className="estudo-slide"
      style={{
        position: "relative",
        width: SLIDE_W,
        height: SLIDE_H,
        background: "#f3f3f2",
        overflow: "hidden",
        color: "#111",
      }}
    >
      {children}
      <div
        style={{
          position: "absolute",
          left: 66,
          right: 66,
          bottom: 14,
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontSize: 14,
          color: MUTED,
        }}
      >
        <LogoChip brand={brand} size={24} />
        <b style={{ fontFamily: HEAD, color: "#111", fontSize: 15, fontWeight: 700 }}>{brand.name}</b>
        <span>· Corretor · {brand.creci}</span>
        <span style={{ marginLeft: 14 }}>Estudo de mercado elaborado com Avaluz</span>
        <b style={{ marginLeft: "auto", fontFamily: HEAD, color: "#111", fontSize: 15, fontWeight: 700 }}>
          {String(page).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </b>
      </div>
    </div>
  );
}

/* ───────────── 1 · capa ───────────── */

function Cover({ brand }: { brand: BrandInfo }) {
  return (
    <div
      className="estudo-slide"
      style={{ position: "relative", width: SLIDE_W, height: SLIDE_H, background: "#121212", overflow: "hidden", color: "#fff" }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          width: 560,
          backgroundImage: `url(${brand.coverPhoto})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          width: 562,
          background: "linear-gradient(90deg, #121212 0%, rgba(18,18,18,.55) 35%, rgba(18,18,18,0) 75%)",
        }}
      />
      <svg width={SLIDE_W} height={SLIDE_H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden>
        {[160, 220, 280, 340, 400, 460].map((r) => (
          <circle key={r} cx={800} cy={330} r={r} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth={1.2} />
        ))}
      </svg>

      <div style={{ position: "absolute", top: 42, left: 76 }}>
        {brand.logoUrl ? (
          <span style={{ width: 62, height: 62, borderRadius: 10, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src={brand.logoUrl} alt="" draggable={false} style={{ width: "78%", height: "78%", objectFit: "contain" }} />
          </span>
        ) : (
          <img src="/favicon-96x96.png" alt="" width={62} height={62} draggable={false} style={{ borderRadius: 10 }} />
        )}
      </div>
      <div
        style={{
          position: "absolute",
          top: 66,
          right: 76,
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.18em",
          color: "rgba(255,255,255,.6)",
          ...upper,
        }}
      >
        18 de novembro de 2026
      </div>

      <div style={{ position: "absolute", left: 76, top: 232, whiteSpace: "nowrap" }}>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 104, lineHeight: 0.98, ...upper }}>Estudo</div>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 104, lineHeight: 1.02, color: LIGHT, ...upper }}>
          de mercado
        </div>
        <div style={{ width: 66, height: 4, background: BRAND, margin: "26px 0 32px" }} />
        <div style={{ fontFamily: HEAD, fontWeight: 600, fontSize: 30, letterSpacing: "0.07em", ...upper }}>
          Apartamento em Águas Claras
        </div>
        <div style={{ fontSize: 21, color: "rgba(255,255,255,.55)", marginTop: 8 }}>Quadra 209, Brasília · DF</div>
      </div>

      <div style={{ position: "absolute", left: 76, bottom: 52, display: "flex", alignItems: "center", gap: 18 }}>
        <LogoChip brand={brand} size={58} />
        <div>
          <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 24 }}>{brand.name}</div>
          <div style={{ fontSize: 18, color: "rgba(255,255,255,.55)" }}>Corretor · {brand.creci}</div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: 90,
          bottom: 40,
          background: "rgba(0,0,0,.7)",
          borderRadius: 999,
          padding: "5px 12px",
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.08em",
          ...upper,
        }}
      >
        • Foto do imóvel
      </div>
    </div>
  );
}

/* ───────────── 2 · o imóvel ───────────── */

function Property({ brand, page, total }: { brand: BrandInfo; page: number; total: number }) {
  const stats = [
    ["Área total", `${SUBJECT.area} m²`],
    ["Quartos", String(SUBJECT.quartos)],
    ["Banheiros", String(SUBJECT.banheiros)],
    ["Vagas", String(SUBJECT.vagas)],
    ["Tipo", "Apartamento"],
    ["Bairro", "Águas Claras"],
  ];
  return (
    <Frame brand={brand} page={page} total={total}>
      <div
        style={{
          position: "absolute",
          left: 66,
          top: 54,
          width: 418,
          height: 584,
          borderRadius: 6,
          overflow: "hidden",
          backgroundImage: `url(${brand.propertyPhoto})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,.7) 100%)" }} />
        <div style={{ position: "absolute", left: 32, bottom: 62, color: "#fff", fontFamily: HEAD, fontWeight: 800, lineHeight: 1 }}>
          <span style={{ fontSize: 86 }}>70</span>
          <span style={{ fontSize: 32, marginLeft: 8 }}>m²</span>
        </div>
        <div style={{ position: "absolute", left: 32, bottom: 30, color: "rgba(255,255,255,.75)", fontSize: 14 }}>Foto do imóvel</div>
      </div>

      <div style={{ position: "absolute", left: 533, top: 58, right: 66 }}>
        <Eyebrow>O seu imóvel</Eyebrow>
        <Title size={50} style={{ marginTop: 14 }}>
          Apartamento em
          <br />
          Águas Claras
        </Title>
        <div style={{ fontSize: 21, color: MUTED, marginTop: 14 }}>Quadra 209, Brasília · DF</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginTop: 22 }}>
          {stats.map(([label, value]) => (
            <Card key={label} style={{ padding: "20px 22px", height: 104, boxSizing: "border-box" }}>
              <div style={{ ...upper, fontFamily: HEAD, fontSize: 14, fontWeight: 600, letterSpacing: "0.12em", color: MUTED }}>{label}</div>
              <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: value.length > 10 ? 23 : 36, marginTop: value.length > 10 ? 14 : 6, whiteSpace: "nowrap" }}>{value}</div>
            </Card>
          ))}
        </div>
        <Card style={{ padding: "20px 22px", marginTop: 10 }}>
          <div style={{ ...upper, fontFamily: HEAD, fontSize: 14, fontWeight: 600, letterSpacing: "0.12em", color: MUTED }}>Sobre o imóvel</div>
          <div style={{ fontSize: 21, marginTop: 8, lineHeight: 1.35 }}>
            Apartamento de 70 m² em Águas Claras, Brasília. Tem 1 banheiro.
          </div>
        </Card>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · método ───────────── */

function Method({ brand, page, total }: { brand: BrandInfo; page: number; total: number }) {
  const steps = [
    ["01", "Pesquisa de mercado", "Levantamento de 200 imóveis à venda em Águas Claras e nos bairros próximos."],
    ["02", "Seleção das amostras", "Seleção dos 20 imóveis com área, número de quartos e localização mais próximos do imóvel avaliado."],
    ["03", "Cálculo do valor", "Aplicação do valor médio por metro quadrado das amostras, com ajustes às características do imóvel avaliado."],
  ];
  return (
    <Frame brand={brand} page={page} total={total}>
      <div style={{ position: "absolute", left: 66, top: 54 }}>
        <Eyebrow>Metodologia</Eyebrow>
        <Title size={44} style={{ marginTop: 12 }}>
          Método de avaliação comparativo
        </Title>
      </div>
      <div style={{ position: "absolute", left: 66, right: 66, top: 160, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {steps.map(([n, title, text], i) => {
          const hot = i === 2;
          return (
            <div
              key={n}
              style={{
                background: hot ? BRAND : "#fff",
                color: hot ? INK : "#111",
                borderRadius: 6,
                padding: "28px 30px",
                height: 374,
                boxSizing: "border-box",
              }}
            >
              <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 68, color: hot ? INK : BRAND, lineHeight: 1 }}>{n}</div>
              <div style={{ ...upper, fontFamily: HEAD, fontWeight: 800, fontSize: 25, marginTop: 34 }}>{title}</div>
              <div style={{ fontSize: 21, lineHeight: 1.55, marginTop: 14, color: hot ? INK : MUTED, opacity: hot ? 0.9 : 1 }}>{text}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 66, right: 66, top: 553, fontSize: 18, color: MUTED }}>
        Anúncios coletados pelo monitoramento até 18/11/2026. Os valores das amostras são de oferta; o valor final de negociação pode variar.
      </div>
    </Frame>
  );
}

/* ───────────── 4 · quadro comparativo ───────────── */

function Table({ brand, page, total }: { brand: BrandInfo; page: number; total: number }) {
  const cols = "1.7fr 0.9fr 0.9fr 1.1fr 0.8fr 1.5fr 1.2fr";
  const rows: Array<{ label: string; area: number; q: number; b: number; v: number; val: number; per: number; hot?: boolean }> = [
    { label: "Seu imóvel", area: SUBJECT.area, q: SUBJECT.quartos, b: SUBJECT.banheiros, v: SUBJECT.vagas, val: SUBJECT.valor, per: SUBJECT.m2, hot: true },
    ...SAMPLES.map((s: Sample) => ({
      label: `Amostra ${String(s.n).padStart(2, "0")}`,
      area: s.area,
      q: s.quartos,
      b: s.banheiros,
      v: s.vagas,
      val: s.valor,
      per: m2(s),
    })),
  ];
  const cell: CSSProperties = { textAlign: "right" };
  return (
    <Frame brand={brand} page={page} total={total}>
      <div style={{ position: "absolute", left: 66, top: 46 }}>
        <Eyebrow>Quadro comparativo</Eyebrow>
        <Title size={42} style={{ marginTop: 10 }}>
          Os 20 imóveis lado a lado
        </Title>
      </div>
      <div style={{ position: "absolute", right: 66, top: 52, display: "flex", gap: 10 }}>
        <Card style={{ padding: "11px 20px" }}>
          <div style={{ ...upper, fontFamily: HEAD, fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", color: MUTED }}>Média das amostras</div>
          <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 28 }}>R$ {AVG_M2.toLocaleString("pt-BR")}/m²</div>
        </Card>
        <div style={{ background: BRAND, color: INK, borderRadius: 6, padding: "11px 20px" }}>
          <div style={{ ...upper, fontFamily: HEAD, fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", opacity: 0.85 }}>Seu imóvel</div>
          <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 28 }}>R$ {SUBJECT.m2.toLocaleString("pt-BR")}/m²</div>
        </div>
      </div>
      <Card style={{ position: "absolute", left: 66, right: 66, top: 146, padding: "10px 12px 8px", fontSize: 13.5 }}>
        <div style={{ display: "grid", gridTemplateColumns: cols, padding: "6px 12px 8px", ...upper, fontFamily: HEAD, fontSize: 12, fontWeight: 600, letterSpacing: "0.14em", color: MUTED }}>
          <span>Imóvel</span>
          <span style={cell}>Área</span>
          <span style={cell}>Quartos</span>
          <span style={cell}>Banheiros</span>
          <span style={cell}>Vagas</span>
          <span style={cell}>Valor</span>
          <span style={cell}>R$/m²</span>
        </div>
        {rows.map((r) => (
          <div
            key={r.label}
            style={{
              display: "grid",
              gridTemplateColumns: cols,
              padding: "0 12px",
              height: 22.7,
              alignItems: "center",
              background: r.hot ? BRAND : undefined,
              color: r.hot ? INK : "#111",
              fontWeight: r.hot ? 700 : 400,
              borderBottom: r.hot ? undefined : "1px solid #ececec",
              borderRadius: r.hot ? 3 : 0,
            }}
          >
            <span style={{ fontWeight: r.hot ? 700 : 500 }}>{r.label}</span>
            <span style={cell}>{r.area} m²</span>
            <span style={cell}>{r.q}</span>
            <span style={cell}>{r.b}</span>
            <span style={cell}>{r.v}</span>
            <span style={cell}>{brl(r.val)}</span>
            <span style={cell}>R$ {r.per.toLocaleString("pt-BR")}</span>
          </div>
        ))}
      </Card>
    </Frame>
  );
}

/* ───────────── 5 · valor ───────────── */

function Value({ brand, page, total }: { brand: BrandInfo; page: number; total: number }) {
  const tiers = [
    { tag: "Alta aderência", value: RANGE.low, note: "Tende a vender mais rápido", sub: " · em 1 a 2 meses" },
    { tag: "Aderência ideal", value: RANGE.ideal, note: "Recomendado", sub: " · equilíbrio entre preço e prazo", hot: true },
    { tag: "Baixa aderência", value: RANGE.high, note: "Acima do mercado", sub: " · pode levar mais de 12 meses" },
  ];
  return (
    <Frame brand={brand} page={page} total={total}>
      <div style={{ position: "absolute", left: 66, top: 52 }}>
        <Eyebrow>O valor do seu imóvel</Eyebrow>
      </div>
      <div
        style={{
          position: "absolute",
          left: 62,
          top: 78,
          fontFamily: HEAD,
          fontWeight: 800,
          fontSize: 138,
          lineHeight: 1.12,
          color: BRAND,
          whiteSpace: "nowrap",
        }}
      >
        {brl(RANGE.ideal)}
      </div>
      <div style={{ position: "absolute", left: 872, top: 108, width: 342, fontSize: 23, lineHeight: 1.5, color: MUTED }}>
        Valor recomendado para anúncio, calculado a partir de 20 imóveis comparáveis na região.
      </div>
      <div style={{ position: "absolute", left: 66, right: 66, top: 283, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {tiers.map((t) => (
          <div
            key={t.tag}
            style={{
              position: "relative",
              background: t.hot ? BRAND : "#fff",
              color: t.hot ? INK : "#111",
              borderRadius: 6,
              padding: "28px 28px",
              height: 240,
              boxSizing: "border-box",
            }}
          >
            <div style={{ ...upper, fontFamily: HEAD, fontSize: 16, fontWeight: 600, letterSpacing: "0.14em", color: t.hot ? INK : MUTED, opacity: t.hot ? 0.9 : 1 }}>
              {t.tag}
            </div>
            {t.hot && (
              <span
                style={{
                  position: "absolute",
                  right: 22,
                  top: -15,
                  background: "#fff",
                  boxShadow: "0 2px 8px rgba(0,0,0,.18)",
                  color: "#111",
                  borderRadius: 999,
                  padding: "6px 16px",
                  fontFamily: HEAD,
                  fontWeight: 800,
                  fontSize: 14,
                  letterSpacing: "0.1em",
                  ...upper,
                }}
              >
                Recomendado
              </span>
            )}
            <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 52, marginTop: 18 }}>{brl(t.value)}</div>
            <div style={{ fontSize: 21, lineHeight: 1.45, marginTop: 16, color: t.hot ? INK : MUTED }}>
              <b style={{ color: t.hot ? INK : "#111" }}>{t.note}</b>
              {t.sub}
            </div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 66, right: 66, top: 566, display: "flex", gap: 36, fontSize: 21, color: MUTED }}>
        <span>
          <b style={{ color: "#111" }}>R$ {SUBJECT.m2.toLocaleString("pt-BR")}</b> por metro quadrado
        </span>
        <span>
          <b style={{ color: "#111" }}>{SUBJECT.area} m²</b> de área total
        </span>
        <span>
          Confiança da análise: <b style={{ color: "#111" }}>alta (20 comparáveis)</b>
        </span>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · posicionamento ───────────── */

function Position({ brand, page, total }: { brand: BrandInfo; page: number; total: number }) {
  const PLOT_X = 57;
  const PLOT_W = 1000;
  const MIN = 450000;
  const MAX = 900000;
  const x = (v: number) => PLOT_X + ((v - MIN) / (MAX - MIN)) * PLOT_W;
  const D = 27;

  // empilha as amostras que cairiam uma sobre a outra
  const placed: Array<{ x: number; level: number }> = [{ x: x(SUBJECT.valor), level: 0 }];
  const dots = [...SAMPLES]
    .sort((a, b) => a.valor - b.valor || a.n - b.n)
    .map((s) => {
      const px = x(s.valor);
      let level = 0;
      while (placed.some((p) => p.level === level && Math.abs(p.x - px) < D - 1)) level++;
      placed.push({ x: px, level });
      return { s, px, level };
    });

  const below = SAMPLES.filter((s) => s.valor < RANGE.low).sort((a, b) => a.valor - b.valor || a.n - b.n);
  const within = SAMPLES.filter((s) => s.valor >= RANGE.low && s.valor <= RANGE.high).sort((a, b) => a.valor - b.valor || a.n - b.n);
  const above = SAMPLES.filter((s) => s.valor > RANGE.high).sort((a, b) => a.valor - b.valor || a.n - b.n);
  const pct = (v: number) => {
    const p = Math.round((v / RANGE.ideal - 1) * 100);
    return `${p > 0 ? "+" : "−"}${Math.abs(p)}%`;
  };
  const inRange = (s: Sample) => s.valor >= RANGE.low && s.valor <= RANGE.high;
  const ticks = [450000, 500000, 600000, 700000, 800000, 900000];

  const badge = (n: number, color: string) => (
    <span
      style={{
        width: 22,
        height: 22,
        borderRadius: "50%",
        border: `2px solid ${color}`,
        color,
        fontSize: 11,
        fontWeight: 800,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {String(n).padStart(2, "0")}
    </span>
  );

  const list = (items: Sample[], hot: boolean) =>
    items.slice(0, 3).map((s) => (
      <div
        key={s.n}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "4px 0",
          borderBottom: `1px solid ${hot ? "rgba(255,255,255,.25)" : "#e8e8e8"}`,
          fontFamily: HEAD,
          fontWeight: 800,
          fontSize: 22,
        }}
      >
        {badge(s.n, hot ? INK : "#111")}
        <span>{brl(s.valor)}</span>
        <span style={{ marginLeft: "auto", fontWeight: 500, fontSize: 19, opacity: 0.8 }}>{pct(s.valor)}</span>
      </div>
    ));

  return (
    <Frame brand={brand} page={page} total={total}>
      <div style={{ position: "absolute", left: 66, top: 48 }}>
        <Eyebrow>Posicionamento de preço</Eyebrow>
        <Title size={33} style={{ marginTop: 10 }}>
          Onde o seu imóvel se posiciona frente à concorrência
        </Title>
      </div>

      <Card style={{ position: "absolute", left: 66, right: 66, top: 128, height: 252 }}>
        <div style={{ position: "absolute", left: PLOT_X, top: 40, width: PLOT_W, height: 150, background: "#f3f3f2" }} />
        <div
          style={{
            position: "absolute",
            left: x(RANGE.low),
            width: x(RANGE.high) - x(RANGE.low),
            top: 40,
            height: 150,
            background: SOFT,
          }}
        />
        <div style={{ position: "absolute", left: PLOT_X + 70, top: 48, ...upper, fontFamily: HEAD, fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", color: "#8a8a8f" }}>
          Abaixo da faixa
        </div>
        <div style={{ position: "absolute", left: x(RANGE.high) + 150, top: 48, ...upper, fontFamily: HEAD, fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", color: "#8a8a8f" }}>
          Acima da faixa
        </div>

        {/* linha e etiqueta do imóvel */}
        <div style={{ position: "absolute", left: x(SUBJECT.valor) - 1.5, top: 36, width: 3, height: 154, background: BRAND }} />
        <div
          style={{
            position: "absolute",
            left: x(SUBJECT.valor),
            top: 12,
            transform: "translateX(-50%)",
            background: BRAND,
            color: INK,
            borderRadius: 999,
            padding: "5px 14px",
            fontFamily: HEAD,
            fontWeight: 800,
            fontSize: 13,
            whiteSpace: "nowrap",
            ...upper,
          }}
        >
          Seu imóvel · R$ 611 mil
        </div>

        {dots.map(({ s, px, level }) => (
          <span
            key={s.n}
            style={{
              position: "absolute",
              left: px - D / 2,
              top: 190 - D - 1 - level * D,
              width: D,
              height: D,
              borderRadius: "50%",
              background: inRange(s) ? SPOT : "#1a1a1a",
              color: "#fff",
              fontSize: 11.5,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {String(s.n).padStart(2, "0")}
          </span>
        ))}
        <span
          style={{
            position: "absolute",
            left: x(SUBJECT.valor) - 8,
            top: 190 - 8,
            width: 16,
            height: 16,
            borderRadius: "50%",
            background: BRAND,
            border: "2px solid #fff",
            boxSizing: "border-box",
          }}
        />
        <div style={{ position: "absolute", left: PLOT_X, width: PLOT_W, top: 190, height: 1, background: "#cfcfd2" }} />
        {ticks.map((t) => (
          <div key={t} style={{ position: "absolute", left: x(t), top: 198, transform: "translateX(-50%)", fontSize: 13, color: MUTED, whiteSpace: "nowrap" }}>
            R$ {t / 1000} mil
          </div>
        ))}
        <div style={{ position: "absolute", left: 24, top: 224, display: "flex", gap: 20, fontSize: 14, color: MUTED }}>
          <span>
            <span style={{ display: "inline-block", width: 10, height: 10, borderRadius: "50%", background: SPOT, marginRight: 7 }} />
            dentro da faixa de mercado ({brl(RANGE.low)} a {brl(RANGE.high)})
          </span>
          <span>
            <span style={{ display: "inline-block", width: 10, height: 10, borderRadius: "50%", background: "#1a1a1a", marginRight: 7 }} />
            fora da faixa · número = amostra
          </span>
        </div>
      </Card>

      <div style={{ position: "absolute", left: 66, right: 66, top: 390, display: "grid", gridTemplateColumns: "1fr 1.05fr 1fr", gap: 14 }}>
        <Card style={{ padding: "18px 22px", height: 286, boxSizing: "border-box" }}>
          <div style={{ ...upper, fontFamily: HEAD, fontSize: 14, fontWeight: 700, letterSpacing: "0.14em", color: MUTED }}>Abaixo da faixa</div>
          <div style={{ fontSize: 17, color: MUTED, margin: "6px 0 4px" }}>Pedem menos que {brl(RANGE.low)}</div>
          {list(below, false)}
          <div style={{ fontSize: 17, color: MUTED, marginTop: 8 }}>+ {below.length - 3} amostras</div>
        </Card>
        <div style={{ background: BRAND, color: INK, borderRadius: 6, padding: "18px 22px", height: 286, boxSizing: "border-box" }}>
          <div style={{ ...upper, fontFamily: HEAD, fontSize: 14, fontWeight: 700, letterSpacing: "0.14em", opacity: 0.9 }}>Dentro da faixa</div>
          <div style={{ fontSize: 16, margin: "6px 0 4px", opacity: 0.9 }}>
            {brl(RANGE.low)} a {brl(RANGE.high)}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 0", borderBottom: "1px solid rgba(255,255,255,.25)", fontFamily: HEAD, fontWeight: 800, fontSize: 22 }}>
            <span style={{ width: 22, height: 22, borderRadius: "50%", background: INK, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: BRAND }} />
            </span>
            Seu imóvel · {brl(RANGE.ideal)}
          </div>
          {list(within, true).slice(0, 3)}
          <div style={{ fontSize: 17, marginTop: 8, opacity: 0.9 }}>+ {within.length - 3} amostras</div>
        </div>
        <Card style={{ padding: "18px 22px", height: 286, boxSizing: "border-box" }}>
          <div style={{ ...upper, fontFamily: HEAD, fontSize: 14, fontWeight: 700, letterSpacing: "0.14em", color: MUTED }}>Acima da faixa</div>
          <div style={{ fontSize: 17, color: MUTED, margin: "6px 0 4px" }}>Pedem mais que {brl(RANGE.high)}</div>
          {list(above, false)}
        </Card>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · R$/m² por amostra ───────────── */

function PerM2({ brand, page, total }: { brand: BrandInfo; page: number; total: number }) {
  const bars = SAMPLES.slice(0, 10);
  const vals = bars.map(m2);
  const CH = { left: 70, right: 28, top: 36, bottom: 56, w: 874, h: 458 };
  const plotW = CH.w - CH.left - CH.right;
  const plotH = CH.h - CH.top - CH.bottom;
  const yMax = 10000;
  const y = (v: number) => CH.top + plotH - (v / yMax) * plotH;
  const slot = plotW / bars.length;
  const minI = vals.indexOf(Math.min(...vals));
  const maxI = vals.indexOf(Math.max(...vals));

  return (
    <Frame brand={brand} page={page} total={total}>
      <div style={{ position: "absolute", left: 66, top: 54 }}>
        <Eyebrow>Preço por metro quadrado</Eyebrow>
        <Title size={44} style={{ marginTop: 12 }}>
          Quanto vale cada m² na região
        </Title>
      </div>
      <Card style={{ position: "absolute", left: 66, top: 150, width: CH.w, height: CH.h + 36 }}>
        <svg width={CH.w} height={CH.h + 36} style={{ display: "block" }}>
          {[0, 2500, 5000, 7500, 10000].map((t) => (
            <g key={t}>
              <line x1={CH.left} x2={CH.w - CH.right} y1={y(t)} y2={y(t)} stroke="#ececec" />
              <text x={CH.left - 12} y={y(t) + 4} textAnchor="end" fontSize={13} fill="#8a8a8f">
                {t.toLocaleString("pt-BR")}
              </text>
            </g>
          ))}
          {bars.map((s, i) => {
            const bw = slot * 0.7;
            const bx = CH.left + i * slot + (slot - bw) / 2;
            return (
              <g key={s.n}>
                <rect x={bx} y={y(vals[i])} width={bw} height={y(0) - y(vals[i])} rx={3} fill={BRAND} />
                <text x={bx + bw / 2} y={y(vals[i]) - 8} textAnchor="middle" fontSize={16} fontWeight={800} fill="#111" stroke="#fff" strokeWidth={5} paintOrder="stroke" strokeLinejoin="round" style={{ fontFamily: HEAD }}>
                  {vals[i].toLocaleString("pt-BR")}
                </text>
                <text x={bx + bw / 2} y={y(0) + 24} textAnchor="middle" fontSize={15} fill="#74747a">
                  {String(s.n).padStart(2, "0")}
                </text>
              </g>
            );
          })}
          <line x1={CH.left} x2={CH.w - CH.right} y1={y(AVG_M2)} y2={y(AVG_M2)} stroke={SPOT} strokeWidth={2} strokeDasharray="6 5" />
          <g fontSize={15} fill="#74747a">
            <line x1={CH.left} x2={CH.left + 22} y1={CH.h + 12} y2={CH.h + 12} stroke={SPOT} strokeWidth={2} strokeDasharray="5 4" />
            <text x={CH.left + 30} y={CH.h + 17} fontWeight={700} fill={SPOT}>
              média R$ {AVG_M2.toLocaleString("pt-BR")}/m²
            </text>
            <text x={CH.left + 210} y={CH.h + 17}>
              Valores em R$/m², por amostra
            </text>
          </g>
        </svg>
      </Card>
      <div style={{ position: "absolute", left: 960, right: 66, top: 150, display: "flex", flexDirection: "column", gap: 14 }}>
        {[
          ["Menor R$/m²", vals[minI], `Amostra ${String(bars[minI].n).padStart(2, "0")}`],
          ["Maior R$/m²", vals[maxI], `Amostra ${String(bars[maxI].n).padStart(2, "0")}`],
        ].map(([label, v, sub]) => (
          <Card key={label as string} style={{ padding: "22px 26px", height: 150, boxSizing: "border-box" }}>
            <div style={{ ...upper, fontFamily: HEAD, fontSize: 14, fontWeight: 600, letterSpacing: "0.14em", color: MUTED }}>{label}</div>
            <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 42, marginTop: 8 }}>R$ {(v as number).toLocaleString("pt-BR")}</div>
            <div style={{ fontSize: 19, color: MUTED, marginTop: 4 }}>{sub}</div>
          </Card>
        ))}
        <div style={{ background: BRAND, color: INK, borderRadius: 6, padding: "22px 26px", height: 168, boxSizing: "border-box" }}>
          <div style={{ ...upper, fontFamily: HEAD, fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", opacity: 0.9, whiteSpace: "nowrap" }}>Média das amostras</div>
          <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 42, marginTop: 8 }}>R$ {AVG_M2.toLocaleString("pt-BR")}</div>
          <div style={{ fontSize: 18, marginTop: 4, opacity: 0.92, whiteSpace: "nowrap" }}>ponderada pela área</div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · histórico do m² ───────────── */

function smoothPath(pts: Array<[number, number]>) {
  if (pts.length < 2) return "";
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: [number, number] = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: [number, number] = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

function History({ brand, page, total }: { brand: BrandInfo; page: number; total: number }) {
  const W = 846;
  const H = 392;
  const L = 78;
  const R = 90;
  const T = 30;
  const B = 56;
  const yMin = 8000;
  const yMax = 11000;
  const y = (v: number) => T + (H - T - B) * (1 - (v - yMin) / (yMax - yMin));
  const stepX = (W - L - R) / (HISTORY.length - 1);
  const xi = (i: number) => L + i * stepX;
  const pts = HISTORY.flatMap((p, i) => (p.value == null ? [] : [[xi(i), y(p.value)] as [number, number]]));
  const line = smoothPath(pts);
  const area = `${line} L ${pts[pts.length - 1][0]} ${H - B} L ${pts[0][0]} ${H - B} Z`;
  const first = HISTORY[0].value as number;
  const last = HISTORY[HISTORY.length - 1].value as number;
  const lastX = xi(HISTORY.length - 1);

  return (
    <Frame brand={brand} page={page} total={total}>
      <div style={{ position: "absolute", left: 66, top: 52 }}>
        <Eyebrow>Histórico do metro quadrado</Eyebrow>
        <Title size={32} style={{ marginTop: 10 }}>
          Como o m² em Águas Claras evoluiu nos últimos 12 meses
        </Title>
      </div>
      <Card style={{ position: "absolute", left: 66, top: 146, width: W, height: 500 }}>
        <svg width={W} height={H} style={{ display: "block" }}>
          <defs>
            <linearGradient id="estudo-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--brand)" stopOpacity={0.28} />
              <stop offset="100%" stopColor="var(--brand)" stopOpacity={0} />
            </linearGradient>
          </defs>
          {[8000, 9000, 10000, 11000].map((t) => (
            <g key={t}>
              <line x1={L} x2={W - R + 10} y1={y(t)} y2={y(t)} stroke="#ececec" />
              <text x={L - 14} y={y(t) + 4} textAnchor="end" fontSize={13} fill="#8a8a8f">
                {t.toLocaleString("pt-BR")}
              </text>
            </g>
          ))}
          <line x1={L} x2={W - R + 10} y1={y(first)} y2={y(first)} stroke="#b5b5b9" strokeDasharray="4 4" />
          <path d={area} fill="url(#estudo-area)" />
          <path d={line} fill="none" stroke={BRAND} strokeWidth={4} strokeLinecap="round" />
          {HISTORY.map((p, i) => (
            <g key={p.label}>
              {p.value != null && <circle cx={xi(i)} cy={y(p.value)} r={6} fill="#fff" stroke={BRAND} strokeWidth={3} />}
              <text x={xi(i)} y={H - B + 24} textAnchor="middle" fontSize={14} fill={p.value == null ? "#c4c4c8" : "#74747a"}>
                {p.label}
              </text>
            </g>
          ))}
          <g>
            <rect x={lastX - 64} y={y(last) - 50} width={112} height={32} rx={16} fill={BRAND} />
            <text x={lastX - 8} y={y(last) - 29} textAnchor="middle" fontSize={15} fontWeight={800} fill="var(--brand-ink)" style={{ fontFamily: HEAD }}>
              R$ {last.toLocaleString("pt-BR")}
            </text>
          </g>
          <g>
            <rect x={xi(0) - 8} y={y(first) + 16} width={96} height={30} rx={15} fill="#fff" stroke="#e1e1e4" />
            <text x={xi(0) + 40} y={y(first) + 36} textAnchor="middle" fontSize={14} fontWeight={800} fill="#111" style={{ fontFamily: HEAD }}>
              R$ {first.toLocaleString("pt-BR")}
            </text>
          </g>
        </svg>
        <div style={{ position: "absolute", left: 24, right: 24, top: 398, fontSize: 18, lineHeight: 1.45, color: MUTED }}>
          Mediana do R$/m² dos anúncios de Águas Claras coletados pelo monitoramento em cada mês. Meses em cinza não tiveram dados suficientes.
        </div>
      </Card>
      <div style={{ position: "absolute", left: 930, right: 66, top: 146, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ background: BRAND, color: INK, borderRadius: 6, padding: "22px 26px", height: 156, boxSizing: "border-box" }}>
          <div style={{ ...upper, fontFamily: HEAD, fontSize: 14, fontWeight: 600, letterSpacing: "0.1em", opacity: 0.9, whiteSpace: "nowrap" }}>R$/m² hoje</div>
          <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 44, marginTop: 8 }}>R$ {last.toLocaleString("pt-BR")}</div>
          <div style={{ fontSize: 19, marginTop: 4, opacity: 0.92 }}>novembro de 2026</div>
        </div>
        <Card style={{ padding: "22px 26px", height: 156, boxSizing: "border-box" }}>
          <div style={{ ...upper, fontFamily: HEAD, fontSize: 14, fontWeight: 600, letterSpacing: "0.1em", color: MUTED, whiteSpace: "nowrap" }}>Variação no período</div>
          <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 44, marginTop: 8, color: BRAND }}>
            +{(((last / first) - 1) * 100).toFixed(1).replace(".", ",")}%
          </div>
          <div style={{ fontSize: 18, color: MUTED, marginTop: 4, whiteSpace: "nowrap" }}>desde dezembro de 2025</div>
        </Card>
        <Card style={{ padding: "22px 26px", height: 156, boxSizing: "border-box" }}>
          <div style={{ ...upper, fontFamily: HEAD, fontSize: 14, fontWeight: 600, letterSpacing: "0.1em", color: MUTED, whiteSpace: "nowrap" }}>R$/m² em dez/25</div>
          <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 44, marginTop: 8 }}>R$ {first.toLocaleString("pt-BR")}</div>
          <div style={{ fontSize: 18, color: MUTED, marginTop: 4, whiteSpace: "nowrap" }}>dezembro de 2025</div>
        </Card>
      </div>
    </Frame>
  );
}

/* ───────────── lista final ───────────── */

export interface SlideDef {
  id: string;
  title: string;
  render: (brand: BrandInfo, page: number, total: number) => ReactNode;
}

export const SLIDES: SlideDef[] = [
  { id: "capa", title: "Capa", render: (b) => <Cover brand={b} /> },
  { id: "imovel", title: "O seu imóvel", render: (b, p, t) => <Property brand={b} page={p} total={t} /> },
  { id: "metodo", title: "Metodologia", render: (b, p, t) => <Method brand={b} page={p} total={t} /> },
  { id: "quadro", title: "Quadro comparativo", render: (b, p, t) => <Table brand={b} page={p} total={t} /> },
  { id: "valor", title: "Valor do imóvel", render: (b, p, t) => <Value brand={b} page={p} total={t} /> },
  { id: "posicao", title: "Posicionamento", render: (b, p, t) => <Position brand={b} page={p} total={t} /> },
  { id: "m2", title: "Preço por m²", render: (b, p, t) => <PerM2 brand={b} page={p} total={t} /> },
  { id: "historico", title: "Histórico do m²", render: (b, p, t) => <History brand={b} page={p} total={t} /> },
];
