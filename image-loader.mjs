export const deviceSizes = Object.freeze([375, 640, 750, 828, 1080, 1200, 1440, 1920]);
export const imageSizes = Object.freeze([32, 48, 64, 96, 128, 256, 384]);
export const imageWidths = Object.freeze([...imageSizes, ...deviceSizes].sort((a, b) => a - b));

export function closestImageWidth(requestedWidth) {
  return imageWidths.reduce((closest, candidate) => {
    const candidateDistance = Math.abs(candidate - requestedWidth);
    const closestDistance = Math.abs(closest - requestedWidth);
    return candidateDistance < closestDistance ||
      (candidateDistance === closestDistance && candidate > closest)
      ? candidate
      : closest;
  });
}

export function imageVariantUrl(src, width) {
  if (!src.startsWith("/assets/")) return src;

  const cleanSrc = src.split(/[?#]/, 1)[0];
  const extensionIndex = cleanSrc.lastIndexOf(".");
  const stem = extensionIndex > cleanSrc.lastIndexOf("/") ? cleanSrc.slice(0, extensionIndex) : cleanSrc;
  return `/_img${stem}-${closestImageWidth(width)}.webp`;
}

export default function cloudflareImageLoader({ src, width }) {
  return imageVariantUrl(src, width);
}
