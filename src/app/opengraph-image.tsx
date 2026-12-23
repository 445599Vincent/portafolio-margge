/* eslint-disable @next/next/no-img-element -- ImageResponse usa Satori y requiere un elemento img nativo. */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { heroPhoto } from "@/data/about";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

const portraitData = heroPhoto.src
  ? readFile(join(process.cwd(), "public", heroPhoto.src), "base64")
  : null;

// Colores de globals.css: ImageResponse no lee variables CSS.
const CARBON = "#3d3a35";
const PEACH = "#ffb38a";

/** Arco del retrato, como en el hero: el semicírculo mide la mitad del ancho. */
const ARCH_WIDTH = 424;
const FRAME = 16;

export default async function OpenGraphImage() {
  const portraitSrc = portraitData ? `data:image/jpeg;base64,${await portraitData}` : undefined;
  const innerWidth = ARCH_WIDTH - FRAME * 2;
  const innerHeight = 630 - 56 - FRAME;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          background: CARBON,
          padding: "56px 72px 0",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingBottom: 56,
          }}
        >
          {/*
           * ImageResponse no admite woff2 (el formato de next/font) y su fuente incluida solo trae el
           * peso normal: el trazo del mismo color la engrosa hasta el equivalente visual de 800.
           */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 130,
              lineHeight: 1.04,
              letterSpacing: "3px",
              color: "#ffffff",
              WebkitTextStroke: "8px #ffffff",
            }}
          >
            {site.name.split(" ").map((word) => (
              <span key={word}>{word}</span>
            ))}
          </div>
          {/* Con espacios de no separación se traza en una pieza: ImageResponse deja huecos desiguales entre palabras. */}
          <div style={{ marginTop: 40, fontSize: 38, lineHeight: 1.2, color: PEACH }}>
            {site.title.replaceAll(" ", "\u00a0")}
          </div>
        </div>
        {portraitSrc && (
          <div
            style={{
              width: ARCH_WIDTH,
              height: innerHeight + FRAME,
              display: "flex",
              padding: `${FRAME}px ${FRAME}px 0`,
              background: PEACH,
              borderTopLeftRadius: ARCH_WIDTH / 2,
              borderTopRightRadius: ARCH_WIDTH / 2,
            }}
          >
            <img
              src={portraitSrc}
              alt={heroPhoto.alt}
              width={innerWidth}
              height={innerHeight}
              style={{
                objectFit: "cover",
                objectPosition: "center top",
                borderTopLeftRadius: innerWidth / 2,
                borderTopRightRadius: innerWidth / 2,
              }}
            />
          </div>
        )}
      </div>
    ),
    size,
  );
}
