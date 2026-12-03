// Dados do estudo de exemplo (mesmos números do PDF de demonstração).

export interface Sample {
  n: number;
  area: number;
  quartos: number;
  banheiros: number;
  vagas: number;
  valor: number;
}

export const SUBJECT = {
  area: 70,
  quartos: 0,
  banheiros: 1,
  vagas: 0,
  valor: 611100,
  m2: 8730,
};

export const SAMPLES: Sample[] = [
  { n: 1, area: 74, quartos: 3, banheiros: 2, vagas: 1, valor: 585000 },
  { n: 2, area: 74, quartos: 3, banheiros: 2, vagas: 1, valor: 670000 },
  { n: 3, area: 65, quartos: 2, banheiros: 1, vagas: 2, valor: 510000 },
  { n: 4, area: 64, quartos: 2, banheiros: 1, vagas: 1, valor: 480000 },
  { n: 5, area: 74, quartos: 3, banheiros: 2, vagas: 1, valor: 585000 },
  { n: 6, area: 74, quartos: 3, banheiros: 1, vagas: 2, valor: 660000 },
  { n: 7, area: 64, quartos: 2, banheiros: 1, vagas: 2, valor: 499000 },
  { n: 8, area: 64, quartos: 2, banheiros: 1, vagas: 2, valor: 530000 },
  { n: 9, area: 74, quartos: 3, banheiros: 2, vagas: 1, valor: 630000 },
  { n: 10, area: 64, quartos: 2, banheiros: 1, vagas: 2, valor: 480000 },
  { n: 11, area: 74, quartos: 3, banheiros: 2, vagas: 1, valor: 585000 },
  { n: 12, area: 91, quartos: 3, banheiros: 1, vagas: 2, valor: 870000 },
  { n: 13, area: 74, quartos: 3, banheiros: 1, vagas: 1, valor: 630000 },
  { n: 14, area: 75, quartos: 3, banheiros: 1, vagas: 1, valor: 585000 },
  { n: 15, area: 75, quartos: 3, banheiros: 1, vagas: 2, valor: 699000 },
  { n: 16, area: 74, quartos: 3, banheiros: 1, vagas: 1, valor: 670000 },
  { n: 17, area: 76, quartos: 3, banheiros: 1, vagas: 2, valor: 580000 },
  { n: 18, area: 87, quartos: 3, banheiros: 1, vagas: 1, valor: 729000 },
  { n: 19, area: 75, quartos: 3, banheiros: 1, vagas: 1, valor: 615000 },
  { n: 20, area: 75, quartos: 3, banheiros: 1, vagas: 2, valor: 630000 },
];

export const AVG_M2 = 8299;
export const RANGE = { low: 549990, ideal: 611100, high: 672210 };

export const m2 = (s: Sample) => Math.round(s.valor / s.area);

export const brl = (v: number) => "R$ " + v.toLocaleString("pt-BR");

export interface MonthPoint {
  label: string;
  value: number | null;
}

export const HISTORY: MonthPoint[] = [
  { label: "Dez", value: 8659 },
  { label: "Jan", value: 10560 },
  { label: "Fev", value: 9100 },
  { label: "Mar", value: 9510 },
  { label: "Abr", value: null },
  { label: "Mai", value: null },
  { label: "Jun", value: null },
  { label: "Jul", value: 9400 },
  { label: "Ago", value: null },
  { label: "Set", value: 9410 },
  { label: "Out", value: 9440 },
  { label: "Nov", value: 9318 },
];
