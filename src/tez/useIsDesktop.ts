// Tez - qual casca renderizar. Abaixo do breakpoint fica a coluna mobile;
// a partir dele entram os layouts desktop (telas divididas, grids largos).
// O design desktop foi desenhado a 1440px e só respira a partir de ~1024px.
import { useEffect, useState } from "react";

export const DESKTOP_QUERY = "(min-width: 1024px)";

export function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia(DESKTOP_QUERY).matches,
  );

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    setIsDesktop(mq.matches);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isDesktop;
}
