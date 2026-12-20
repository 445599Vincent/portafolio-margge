export type ImageLoaderArguments = {
  src: string;
  width: number;
  quality?: number;
};

export const deviceSizes: readonly number[];
export const imageSizes: readonly number[];
export const imageWidths: readonly number[];

export function closestImageWidth(requestedWidth: number): number;
export function imageVariantUrl(src: string, width: number): string;

export default function cloudflareImageLoader(args: ImageLoaderArguments): string;
