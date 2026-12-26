/** Tablet (768 a 1023 px) usa as mesmas telas do desktop, com respiros menores. */
import { useEffect, useState } from "react";

const query = "(min-width: 1024px)";

export function useWide(): boolean {
  const [wide, setWide] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const sync = () => setWide(mq.matches);
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return wide;
}
