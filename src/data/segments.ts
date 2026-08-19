export type SegmentIconId =
  | "percent"
  | "sacola"
  | "copo"
  | "pudim"
  | "marmitex"
  | "acai";

export type WheelSegment = {
  id: string;
  lines: [string, string?];
  color: string;
  text: string;
  icon: SegmentIconId;
};

export const segments: WheelSegment[] = [
  {
    id: "desconto-10",
    lines: ["Vale", "10%"],
    color: "#A83716",
    text: "#FFF6E8",
    icon: "percent",
  },
  {
    id: "suco-gratis",
    lines: ["Suco", "Grátis"],
    color: "#E8813A",
    text: "#2B120A",
    icon: "copo",
  },
  {
    id: "frete-gratis",
    lines: ["Frete", "Grátis"],
    color: "#FF9151",
    text: "#2B120A",
    icon: "sacola",
  },
  {
    id: "sobremesa",
    lines: ["Sobre", "mesa"],
    color: "#780806",
    text: "#FFF6E8",
    icon: "pudim",
  },
  {
    id: "marmitex-extra",
    lines: ["Marmitex", "Extra"],
    color: "#D4791A",
    text: "#FFF6E8",
    icon: "marmitex",
  },
  {
    id: "acai-gratis",
    lines: ["Açaí", "Grátis"],
    color: "#C4501F",
    text: "#FFF6E8",
    icon: "acai",
  },
];
