// Tez - qual casca renderizar. Abaixo do breakpoint fica a coluna mobile;
// a partir dele entram os layouts desktop (telas divididas, grids largos).
// Entre 768 e 1023px (tablet) valem as mesmas telas, com respiros menores.
import { useEffect, useState } from "react";

export const DESKTOP_QUERY = "(min-width: 768px)";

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
