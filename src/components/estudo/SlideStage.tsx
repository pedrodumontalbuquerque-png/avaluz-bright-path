import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SLIDES, SLIDE_H, SLIDE_W, type BrandInfo } from "./Slides";
import { themeVars, type StudyTheme } from "./theme";

interface Props {
  brand: BrandInfo;
  theme: StudyTheme;
  index: number;
  onIndexChange: (index: number) => void;
}

/** Palco 16:9: desenha o slide em 1280×720 e escala para a largura disponível. */
export function SlideStage({ brand, theme, index, onIndexChange }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const [scale, setScale] = useState(0.5);
  const [ready, setReady] = useState(false);
  const total = SLIDES.length;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => {
      setScale(el.clientWidth / SLIDE_W);
      setReady(true);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = (next: number) => onIndexChange(Math.min(total - 1, Math.max(0, next)));

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  };
  const onTouchStart = (e: TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
  };

  const slide = SLIDES[index];

  return (
    <div
      ref={wrapRef}
      role="group"
      aria-roledescription="carrossel"
      aria-label={`Estudo de mercado de exemplo, slide ${index + 1} de ${total}: ${slide.title}`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="group relative w-full overflow-hidden rounded-xl bg-zinc-900 shadow-2xl ring-1 ring-black/10 outline-none focus-visible:ring-2 focus-visible:ring-accent print:hidden"
      style={{ aspectRatio: "16 / 9", ...themeVars(theme) }}
    >
      <div
        key={slide.id}
        className="estudo-stage-slide"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: SLIDE_W,
          height: SLIDE_H,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          opacity: ready ? 1 : 0,
          userSelect: "none",
        }}
      >
        {slide.render(brand, index + 1, total)}
      </div>

      <button
        type="button"
        onClick={() => go(index - 1)}
        disabled={index === 0}
        aria-label="Slide anterior"
        className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75 disabled:pointer-events-none disabled:opacity-0 sm:left-3"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        disabled={index === total - 1}
        aria-label="Próximo slide"
        className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75 disabled:pointer-events-none disabled:opacity-0 sm:right-3"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
}
