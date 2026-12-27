// Tez - uma coluna fixa mais alta que a janela: ela rola até o fim e só então
// gruda, para nada ficar escondido embaixo.
import { useLayoutEffect, useRef, useState } from "react";

export function useStickyTop<E extends HTMLElement>(top: number, bottom = 24) {
  const ref = useRef<E>(null);
  const [at, setAt] = useState(top);
  useLayoutEffect(() => {
    const el = ref.current!;
    const measure = () => setAt(Math.min(top, window.innerHeight - el.offsetHeight - bottom));
    measure();
    const seen = new ResizeObserver(measure);
    seen.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      seen.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [top, bottom]);
  return { ref, top: at };
}
