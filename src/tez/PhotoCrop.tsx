// Tez - o enquadramento da foto do perfil: arrastar escolhe a posição, e a barra
// ou dois dedos aproximam. O quadro mostra exatamente o que vai ser salvo.
import React, { useEffect, useRef, useState } from "react";
import { FONT_MONO } from "./data";
import type { Theme } from "./logic";
import { centered, cropPhoto, cropSide, drawCrop, fitCrop, MAX_ZOOM, SIDE, type Crop } from "./photo";

const ARROWS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

export function PhotoCrop({ image, T, onChange }: {
  image: HTMLCanvasElement;
  T: Theme;
  /** O recorte pronto; chamado ao fim de cada gesto, para o botão de salvar valer sempre o que está no quadro. */
  onChange: (photo: string) => void;
}) {
  const frame = useRef<HTMLCanvasElement>(null);
  const [crop, setCrop] = useState<Crop>(() => centered(image));
  // Os gestos leem daqui: vários eventos podem chegar antes de a tela ser redesenhada.
  const now = useRef(crop);
  const fingers = useRef(new Map<number, { x: number; y: number }>());

  const move = (next: Crop) => setCrop((now.current = fitCrop(image, next)));
  const commit = () => onChange(cropPhoto(image, now.current));

  useEffect(() => drawCrop(frame.current!, image, crop), [image, crop]);
  useEffect(() => frame.current!.focus({ preventScroll: true }), []);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const before = [...fingers.current.values()];
    if (!fingers.current.has(e.pointerId)) return;
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const after = [...fingers.current.values()];
    const mid = (p: typeof after) => ({ x: p.reduce((s, q) => s + q.x, 0) / p.length, y: p.reduce((s, q) => s + q.y, 0) / p.length });
    const gap = (p: typeof after) => (p.length > 1 ? Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) : 1);
    const [a, b] = [mid(before), mid(after)];
    const { x, y, zoom } = now.current;
    const next = zoom * (gap(after) / Math.max(1, gap(before)));
    // A foto acompanha o dedo: de pontos da tela para pontos da imagem.
    const scale = cropSide(image, zoom) / e.currentTarget.getBoundingClientRect().width;
    move({ x: x - (b.x - a.x) * scale, y: y - (b.y - a.y) * scale, zoom: next });
  };
  const onPointerEnd = (e: React.PointerEvent) => {
    if (fingers.current.delete(e.pointerId)) commit();
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    const dir = ARROWS[e.key];
    if (!dir) return;
    e.preventDefault();
    const { x, y, zoom } = now.current;
    const step = cropSide(image, zoom) * 0.04;
    move({ x: x + dir[0] * step, y: y + dir[1] * step, zoom });
    commit();
  };

  return (
    <div style={{ width: 240, maxWidth: "100%" }}>
      <canvas
        ref={frame}
        width={SIDE}
        height={SIDE}
        tabIndex={0}
        role="application"
        aria-label="Posição da foto"
        aria-describedby="recorte-ajuda"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onKeyDown={onKeyDown}
        style={{ display: "block", width: "100%", aspectRatio: "1", border: `1px solid ${T.line}`, background: T.surface, cursor: "move", touchAction: "none", userSelect: "none", WebkitUserSelect: "none" }}
      />
      <label style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 44, marginTop: 6, fontFamily: FONT_MONO, fontSize: 15, color: T.muted }}>
        aproximar
        <input
          type="range" min={1} max={MAX_ZOOM} step={0.01} value={crop.zoom} aria-valuetext={`${crop.zoom.toFixed(1).replace(".", ",")} vezes`}
          onChange={(e) => { move({ ...now.current, zoom: Number(e.target.value) }); commit(); }}
          style={{ flex: 1, minWidth: 0, accentColor: T.accent, cursor: "pointer" }}
        />
      </label>
      <p id="recorte-ajuda" style={{ fontFamily: FONT_MONO, fontSize: 15, lineHeight: 1.45, color: T.faint, margin: "2px 0 0", textWrap: "pretty" }}>
        Arraste a foto para escolher a posição. No teclado, use as setas.
      </p>
    </div>
  );
}
