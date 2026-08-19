export type SegmentIconId =
  | "percent"
  | "sacola"
  | "garrafa"
  | "pudim"
  | "reais"
  | "fritas";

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
    lines: ["10%", "OFF"],
    color: "#A83716",
    text: "#FFF6E8",
    icon: "percent",
  },
  {
    id: "frete-gratis",
    lines: ["Frete", "Grátis"],
    color: "#E8813A",
    text: "#2B120A",
    icon: "sacola",
  },
  {
    id: "coca-2l",
    lines: ["Coca", "2L"],
    color: "#FF9151",
    text: "#2B120A",
    icon: "garrafa",
  },
  {
    id: "sobremesa",
    lines: ["Sobre", "mesa"],
    color: "#780806",
    text: "#FFF6E8",
    icon: "pudim",
  },
  {
    id: "desconto-10-reais",
    lines: ["R$10", "OFF"],
    color: "#D4791A",
    text: "#FFF6E8",
    icon: "reais",
  },
  {
    id: "fritas-p",
    lines: ["Fritas", "P"],
    color: "#C4501F",
    text: "#FFF6E8",
    icon: "fritas",
  },
];
