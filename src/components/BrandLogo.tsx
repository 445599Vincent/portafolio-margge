import Image from "next/image";
import type { Brand } from "@/lib/types";
import { Content } from "./ui/Content";

/** Ficha de marca: logo en escala de grises (a color en hover); si no hay logo, muestra el nombre. */
export function BrandLogo({ brand }: { brand: Brand }) {
  return (
    <div className="group flex h-36 items-center justify-center rounded-card bg-white px-5 transition-colors duration-500 hover:bg-tint-peach sm:h-44">
      {brand.logo ? (
        <Image
          src={brand.logo}
          alt={brand.name}
          width={200}
          height={80}
          sizes="200px"
          className="h-14 w-auto max-w-full object-contain grayscale transition-[filter] duration-500 group-hover:grayscale-0 sm:h-20 sm:max-w-[200px]"
        />
      ) : (
        <Content text={brand.name} className="font-display text-center text-2xl text-ink sm:text-3xl" />
      )}
    </div>
  );
}
