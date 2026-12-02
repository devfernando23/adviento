import * as THREE from "three";

export type BadgeState = "locked" | "available" | "opened" | "hovered";

const badgeTextureCache = new Map<string, THREE.CanvasTexture>();
let snowParticleTexture: THREE.CanvasTexture | null = null;

/**
 * Crea y cachea texturas nítidas de sello numérico (1..24) con tipografía editorial.
 * No requiere fuentes remotas ni suspende la escena 3D.
 */
export function getNumberBadgeTexture(
  day: number,
  state: BadgeState
): THREE.CanvasTexture {
  const key = `${day}-${state}`;
  const existing = badgeTextureCache.get(key);
  if (existing) return existing;

  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    const r = size * 0.44;

    ctx.clearRect(0, 0, size, size);

    // Fondo del medallón según estado
    const grad = ctx.createRadialGradient(cx - 24, cy - 28, 12, cx, cy, r);
    if (state === "opened") {
      grad.addColorStop(0, "#fff2c6");
      grad.addColorStop(0.55, "#e6b85c");
      grad.addColorStop(1, "#9a6c22");
    } else if (state === "hovered") {
      grad.addColorStop(0, "#fff8e8");
      grad.addColorStop(0.7, "#f0d399");
      grad.addColorStop(1, "#b88739");
    } else if (state === "available") {
      grad.addColorStop(0, "#fbf5ea");
      grad.addColorStop(0.75, "#e6d8c3");
      grad.addColorStop(1, "#bfa989");
    } else {
      // Bloqueado: tono escarcha serena
      grad.addColorStop(0, "#243248");
      grad.addColorStop(0.75, "#192336");
      grad.addColorStop(1, "#101725");
    }

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Borde metálico exterior
    ctx.lineWidth = state === "opened" || state === "hovered" ? 10 : 7;
    ctx.strokeStyle =
      state === "locked"
        ? "rgba(166, 188, 219, 0.55)"
        : state === "opened"
          ? "#fff4cf"
          : "#d8ac5e";
    ctx.stroke();

    // Anillo fino interior
    ctx.beginPath();
    ctx.arc(cx, cy, r - 16, 0, Math.PI * 2);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle =
      state === "locked"
        ? "rgba(176, 198, 230, 0.25)"
        : state === "opened"
          ? "rgba(92, 54, 12, 0.35)"
          : "rgba(130, 88, 34, 0.35)";
    ctx.stroke();

    // Número editorial con serifa (alto contraste en todos los estados)
    ctx.fillStyle =
      state === "locked"
        ? "#e1ecfc"
        : state === "opened"
          ? "#1a0e02"
          : "#1d120a";
    ctx.font = '700 116px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(day), cx, cy + 6);

    // Pequeña estrella superior en días abiertos
    if (state === "opened") {
      ctx.fillStyle = "#2b1704";
      ctx.font = "700 26px Georgia, serif";
      ctx.fillText("✦", cx, cy - 66);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  badgeTextureCache.set(key, texture);
  return texture;
}

/**
 * Textura suave radial para los copos de nieve y destellos dorados (sin bordes cuadrados).
 */
export function getSoftSnowTexture(): THREE.CanvasTexture {
  if (snowParticleTexture) return snowParticleTexture;

  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const c = size / 2;
    const grad = ctx.createRadialGradient(c, c, 2, c, c, c);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.45, "rgba(240, 246, 255, 0.85)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  snowParticleTexture = texture;
  return texture;
}
