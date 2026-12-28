// Tez - a câmera do leitor: liga, lê até achar um código e desliga. Nenhuma
// imagem sai do aparelho; o último quadro fica só na tela, atrás do resultado.
import { twiceInARow } from "./barcodes";

/** "blocked": a pessoa ou o navegador negou. "none": não há câmera aqui. "failed": não abriu desta vez. */
export type CameraFailure = "blocked" | "none" | "failed";

export interface ScanEvents {
  /** A câmera abriu. `torch` acende e apaga a luz, se o aparelho deixar. */
  onLive: (torch: ((on: boolean) => Promise<void>) | null) => void;
  onStop: () => void;
  onCode: (ean13: string) => void;
  onFail: (why: CameraFailure) => void;
}

/** Entre uma tentativa de leitura e outra. */
const PAUSE_MS = 90;

/** O navegador oferece câmera? Alguns navegadores dentro de aplicativos não oferecem. */
export const cameraAllowed = () => !!navigator.mediaDevices?.getUserMedia;

/** Há alguma câmera? Não pede permissão. Na dúvida, diz que sim. */
export async function hasCamera(): Promise<boolean> {
  if (!cameraAllowed()) return false;
  try {
    return (await navigator.mediaDevices.enumerateDevices()).some((d) => d.kind === "videoinput");
  } catch {
    return true;
  }
}

export function failureOf(error: unknown): CameraFailure {
  const name = (error as { name?: string } | null)?.name;
  if (name === "NotAllowedError") return "blocked";
  // Em uso por outro aplicativo ou interrompida: pode funcionar daqui a pouco.
  if (name === "NotReadableError" || name === "AbortError") return "failed";
  return "none";
}

const stopAll = (stream: MediaStream) => stream.getTracks().forEach((t) => t.stop());

/** Começa a ler e devolve a função que desliga tudo. Com a página escondida, a câmera fica desligada. */
export function scan(video: HTMLVideoElement, still: HTMLCanvasElement, on: ScanEvents): () => void {
  // Cada ligada tem um número: o que ainda estiver a caminho de uma anterior é descartado.
  let run = 0;
  let stream: MediaStream | null = null;

  const halt = () => {
    run++;
    if (!stream) return;
    // Sem a câmera o vídeo some: o último quadro fica parado no lugar dele.
    if (video.videoWidth) {
      still.width = video.videoWidth;
      still.height = video.videoHeight;
      still.getContext("2d")?.drawImage(video, 0, 0);
    }
    stopAll(stream);
    stream = null;
    video.srcObject = null;
    on.onStop();
  };

  const start = async () => {
    const me = ++run;
    const reader = import("./barcodeReader");
    // Tratado lá embaixo; aqui é só para não virar um erro solto se a câmera falhar antes.
    reader.catch(() => {});
    let opened: MediaStream;
    try {
      opened = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: "environment", width: { ideal: 1920 }, height: { ideal: 1080 } },
      });
    } catch (e) {
      if (me === run) on.onFail(failureOf(e));
      return;
    }
    if (me !== run) return stopAll(opened);
    stream = opened;
    video.srcObject = opened;
    await video.play().catch(() => {});
    if (me !== run) return;
    const track = opened.getVideoTracks()[0];
    // `torch` ainda não está nos tipos do TypeScript, e o Safari antigo não tem getCapabilities.
    const canLight = !!(track.getCapabilities?.() as { torch?: boolean } | undefined)?.torch;
    on.onLive(canLight ? (lit) => track.applyConstraints({ advanced: [{ torch: lit } as MediaTrackConstraintSet] }) : null);

    let readFrame: (typeof import("./barcodeReader"))["readFrame"];
    try {
      ({ readFrame } = await reader);
    } catch {
      if (me === run) {
        halt();
        on.onFail("failed");
      }
      return;
    }
    const confirm = twiceInARow();
    while (me === run) {
      // Um quadro que não abriu não encerra a leitura.
      const code = confirm(await readFrame(video).catch(() => []));
      if (me !== run) return;
      if (code) {
        halt();
        return on.onCode(code);
      }
      await new Promise((r) => setTimeout(r, PAUSE_MS));
    }
  };

  const onVisibility = () => (document.hidden ? halt() : start());
  document.addEventListener("visibilitychange", onVisibility);
  if (!document.hidden) start();
  return () => {
    document.removeEventListener("visibilitychange", onVisibility);
    halt();
  };
}
