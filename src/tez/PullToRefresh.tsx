// Tez - puxar para recarregar, só na casca do celular. O leque abre conforme o
// dedo desce; aberto por inteiro, soltar recarrega a página.
import React, { useEffect, useRef, useState } from "react";
import { LogoLoader } from "./LogoMotion";

/** O espaço que o conteúdo precisa abrir para soltar valer. */
const TRIGGER = 76;
/** Até onde o conteúdo desce, por mais que o dedo continue. */
const MAX = 124;
/** O leque completa um movimento antes de a página sair da tela. */
const SHOW_MS = 700;

/** Quanto o conteúdo desce para `d` px de dedo: cada vez menos, como um elástico. */
const stretch = (d: number) => MAX * (1 - Math.exp(-d / 150));

/**
 * O que desce com o dedo: a área de rolagem da tela ou, sem ela, a tela inteira.
 * `null` quando o gesto não é nosso: página rolada, diálogo aberto ou algo que se arrasta.
 */
function pulled(from: Element, root: HTMLElement): HTMLElement | null {
  if (document.querySelector("dialog[open]")) return null;
  let area = root;
  for (let el: Element | null = from; el && el !== root; el = el.parentElement) {
    const css = getComputedStyle(el);
    if (el.scrollTop > 0 || css.touchAction === "none") return null;
    if (el instanceof HTMLElement && /auto|scroll/.test(css.overflowY)) area = el;
  }
  if (area !== root) return area;
  // Pelo cabeçalho ou pela navegação, quem desce ainda é o conteúdo.
  const content = root.querySelector<HTMLElement>("[data-pull]");
  return content && content.scrollTop > 0 ? null : content ?? root;
}

export function PullToRefresh({ season, disabled, style, children }: {
  season?: string[] | null;
  /** Com algo por salvar, recarregar perderia o que a pessoa digitou. */
  disabled?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const gap = useRef<HTMLDivElement>(null);
  const off = useRef(disabled);
  off.current = disabled;
  const [going, setGoing] = useState(false);

  // Direto no DOM: o React registra touchmove como passivo, e aqui é preciso
  // cancelar a rolagem do navegador desde o primeiro movimento.
  useEffect(() => {
    const el = root.current!;
    const box = gap.current!;
    let area: HTMLElement | null = null;
    let x = 0, y = 0, pull = 0, active = false, leaving = false, timer = 0;

    const draw = (px: number, ease = "") => {
      pull = px;
      if (!area) return;
      area.style.transition = ease && `transform ${ease}`;
      area.style.transform = px || ease ? `translateY(${px}px)` : "";
      box.style.transition = ease && `height ${ease}`;
      box.style.height = `${px}px`;
      if (!ease) box.style.setProperty("--open", String(Math.min(1, px / TRIGGER)));
    };
    const release = () => {
      const moved = area;
      if (!active) { area = null; return; }
      active = false;
      draw(0, ".25s ease");
      // Um transform esquecido prenderia os elementos fixos à área de rolagem.
      timer = window.setTimeout(() => {
        if (moved) moved.style.transition = moved.style.transform = "";
        area = null;
      }, 260);
    };

    const start = (e: TouchEvent) => {
      if (leaving) return;
      if (e.touches.length > 1) return release();
      if (off.current) return;
      window.clearTimeout(timer);
      if (area) draw(0);
      area = pulled(e.target as Element, el);
      x = e.touches[0].clientX;
      y = e.touches[0].clientY;
    };
    const move = (e: TouchEvent) => {
      if (leaving) { if (e.cancelable) e.preventDefault(); return; }
      if (!area) return;
      const dy = e.touches[0].clientY - y;
      if (!active) {
        const dx = Math.abs(e.touches[0].clientX - x);
        if (!dy && !dx) return;
        // O primeiro movimento decide: para cima ou de lado, é rolagem comum.
        if (dy <= dx || !e.cancelable) { area = null; return; }
        active = true;
        box.style.top = `${area.getBoundingClientRect().top}px`;
      }
      if (e.cancelable) e.preventDefault();
      draw(stretch(Math.max(0, dy)));
    };
    const end = () => {
      if (leaving) return;
      // Sem rede, recarregar trocaria o site pela página de erro do navegador.
      if (!active || pull < TRIGGER || !navigator.onLine) return release();
      leaving = true;
      setGoing(true);
      draw(TRIGGER, ".2s ease");
      timer = window.setTimeout(() => window.location.reload(), SHOW_MS);
    };
    const cancel = () => { if (!leaving) release(); };

    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchmove", move, { passive: false });
    el.addEventListener("touchend", end);
    el.addEventListener("touchcancel", cancel);
    return () => {
      window.clearTimeout(timer);
      if (area) area.style.transition = area.style.transform = "";
      el.removeEventListener("touchstart", start);
      el.removeEventListener("touchmove", move);
      el.removeEventListener("touchend", end);
      el.removeEventListener("touchcancel", cancel);
    };
  }, []);

  return (
    <>
      <div ref={gap} className={going ? "tez-pull tez-pull-go" : "tez-pull"}>
        <LogoLoader size={46} season={season} held={!going} label={going ? "recarregando" : ""} />
      </div>
      <div ref={root} style={style}>{children}</div>
    </>
  );
}
