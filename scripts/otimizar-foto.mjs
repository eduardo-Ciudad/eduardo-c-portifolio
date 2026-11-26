import sharp from "sharp";
import { fileURLToPath } from "node:url";

const origem = fileURLToPath(new URL("../public/img/foto-perfil.png", import.meta.url));
const destino = fileURLToPath(new URL("../public/img/foto-perfil-240.webp", import.meta.url));

await sharp(origem)
  .resize(240, 240, { fit: "cover", position: "centre" })
  .webp({ quality: 80 })
  .toFile(destino);

console.log("Foto otimizada: public/img/foto-perfil-240.webp (240×240, WebP qualidade 80).");
