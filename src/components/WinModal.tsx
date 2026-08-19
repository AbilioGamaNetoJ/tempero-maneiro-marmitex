import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { prize } from "../data/prize";
import { orderLink } from "../lib/whatsapp";
import { RedeemForm } from "./RedeemForm";

type Step = "prize" | "form" | "code";

type Props = {
  open: boolean;
  initialStep?: Step;
  code?: string;
  name?: string;
  onClose: () => void;
  onRedeem: (name: string, whatsapp: string) => void;
};

export function WinModal({
  open,
  initialStep = "prize",
  code,
  name,
  onClose,
  onRedeem,
}: Props) {
  const [step, setStep] = useState<Step>(initialStep);
  const [copied, setCopied] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) setStep(initialStep);
  }, [open, initialStep]);

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  async function copyCode() {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#2B120A]/65 p-4 backdrop-blur-sm sm:p-5">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="win-title"
        className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/70 bg-tm-paper px-5 pt-9 pb-6 shadow-[0_24px_70px_rgba(43,18,10,0.4)] sm:px-7"
      >
        <div className="absolute inset-x-0 top-0 h-2 bg-[linear-gradient(90deg,#780806_0_20%,#e8813a_20%_40%,#a83716_40%_60%,#ff9151_60%_80%,#780806_80%)]" aria-hidden="true" />
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-tm-red text-2xl leading-none font-bold text-white shadow-sm transition hover:bg-[#6c0705] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tm-ink"
          aria-label="Fechar"
        >
          ×
        </button>

        {step === "prize" ? (
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-15 w-15 items-center justify-center rounded-full border-4 border-white bg-tm-gold text-2xl font-black text-tm-ink shadow-md">
              🎁
            </div>
            <h2 id="win-title" className="font-display text-4xl leading-none text-tm-red">
              Você ganhou!
            </h2>
            <p className="mt-4 rounded-full border border-tm-gold/35 bg-[#f5e2c7] px-5 py-2 text-base font-extrabold text-tm-ink">
              {prize.title}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-tm-ink/80">{prize.description}</p>
            <button
              type="button"
              onClick={() => setStep("form")}
              className="mt-7 min-h-13 w-full rounded-full bg-tm-orange px-5 py-3 text-base font-extrabold text-white shadow-[0_5px_0_#a65e35] transition duration-200 hover:-translate-y-0.5 hover:bg-[#db7d46] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tm-ink active:translate-y-0 active:shadow-[0_2px_0_#a65e35]"
            >
              Resgatar prêmio
            </button>
          </div>
        ) : null}

        {step === "form" ? (
          <div>
            <h2 id="win-title" className="mb-2 text-center font-display text-3xl leading-none text-tm-red">
              Resgatar prêmio
            </h2>
            <p className="mb-6 text-center text-sm leading-relaxed text-tm-ink/80">
              Preencha para gerar seu cupom de uso no pedido.
            </p>
            <RedeemForm onSubmit={onRedeem} />
          </div>
        ) : null}

        {step === "code" && code ? (
          <div className="flex flex-col items-center text-center">
            <h2 id="win-title" className="font-display text-4xl leading-none text-tm-red">
              Seu cupom
            </h2>
            <p className="mt-2 text-sm text-tm-ink/80">Mostre este código ao fazer seu pedido pelo WhatsApp.</p>
            <div className="mt-5 w-full rounded-2xl border-2 border-dashed border-tm-gold bg-[#fff2de] px-4 py-5">
              <p className="text-xs font-extrabold tracking-[0.18em] text-tm-ink/65 uppercase">
                Seu cupom de brinde
              </p>
              <p className="mt-2 text-4xl font-extrabold tracking-[0.08em] text-tm-red">{code}</p>
              <button
                type="button"
                onClick={copyCode}
                className="mt-4 min-h-10 rounded-full border border-tm-ink/25 bg-white px-4 py-2 text-sm font-bold text-tm-ink transition hover:border-tm-terracotta hover:text-tm-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tm-ink"
              >
                {copied ? "Copiado!" : "Copiar código"}
              </button>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-tm-ink/80">
              Válido no primeiro pedido. Peça para aplicar o cupom na hora de fechar o pedido.
            </p>
            <a
              href={orderLink(name ?? "", code)}
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex min-h-13 w-full items-center justify-center rounded-full bg-tm-orange px-5 py-3 text-center text-base font-extrabold text-white shadow-[0_5px_0_#a65e35] transition duration-200 hover:-translate-y-0.5 hover:bg-[#db7d46] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tm-ink active:translate-y-0 active:shadow-[0_2px_0_#a65e35]"
            >
              Fazer meu pedido
            </a>
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
