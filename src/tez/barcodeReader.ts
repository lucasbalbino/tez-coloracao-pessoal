// Tez - a biblioteca que acha o código de barras na imagem. Pesa, por isso só é
// baixada quando a câmera abre (ver camera.ts): não importe este arquivo direto.
import { BarcodeDetector, prepareZXingModule } from "barcode-detector/ponyfill";
// Servido pelo próprio site. Sem isto ele viria de um servidor externo, que
// receberia o IP da pessoa. A versão tem de ser a mesma que a biblioteca usa.
import wasmUrl from "zxing-wasm/reader/zxing_reader.wasm?url";

prepareZXingModule({ overrides: { locateFile: (path: string, prefix: string) => (path.endsWith(".wasm") ? wasmUrl : prefix + path) } });

const detector = new BarcodeDetector({ formats: ["ean_13", "ean_8", "upc_a"] });

/** Os números de todos os códigos que aparecem no quadro atual do vídeo. */
export const readFrame = async (video: HTMLVideoElement) => (await detector.detect(video)).map((b) => b.rawValue);
