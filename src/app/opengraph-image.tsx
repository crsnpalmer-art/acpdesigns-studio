import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "ACP Designs Studio — Built for real work. Interactive 3D, AI-assisted property operations, and apps.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Screening room palette, mirrored from screening.module.css so the share card
// matches the page it links to. The accent is kept for the human-approval mark.
const GROUND = "#0b0c0e";
const BONE = "#ece8df";
const MUTED = "#a9adb4";
const ACCENT = "#8ab8ff";
const RULE = "rgba(236, 232, 223, 0.16)";

// The hero film's poster, drawn at its own size (1920 x 824, larger than the card)
// and offset so the pen, hand and notebook sit in the right half, clear of the words.
const FILM_WIDTH = 1920;
const FILM_HEIGHT = 824;
const FILM_LEFT = -30;
const FILM_TOP = -30;

const dataUri = (bytes: Buffer, type: string) =>
  `data:${type};base64,${bytes.toString("base64")}`;

export default async function Image() {
  const fontDir = join(process.cwd(), "src/app/og-fonts");
  const publicDir = join(process.cwd(), "public");
  const [wide, sans, mono, film, mark] = await Promise.all([
    readFile(join(fontDir, "Archivo-ExpandedMedium.ttf")),
    readFile(join(fontDir, "Archivo-Regular.ttf")),
    readFile(join(fontDir, "IBMPlexMono-Regular.ttf")),
    readFile(join(publicDir, "films/hf-01.jpg")),
    readFile(join(publicDir, "studio/acp-mark-light.png")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: GROUND,
          color: BONE,
          fontFamily: "Archivo",
        }}
      >
        {/* The hero film, held on its poster frame */}
        <img
          alt=""
          src={dataUri(film, "image/jpeg")}
          width={FILM_WIDTH}
          height={FILM_HEIGHT}
          style={{
            position: "absolute",
            top: FILM_TOP,
            left: FILM_LEFT,
            width: FILM_WIDTH,
            height: FILM_HEIGHT,
          }}
        />
        {/* Ground fades in from the left so the words sit on near-black */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            background:
              "linear-gradient(90deg, rgba(11,12,14,1) 0%, rgba(11,12,14,1) 40%, rgba(11,12,14,0.8) 55%, rgba(11,12,14,0.3) 68%, rgba(11,12,14,0) 84%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            background:
              "linear-gradient(180deg, rgba(11,12,14,0.6) 0%, rgba(11,12,14,0) 24%, rgba(11,12,14,0) 62%, rgba(11,12,14,0.9) 92%)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            padding: "48px 56px 44px",
          }}
        >
          {/* Header row */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: "IBM Plex Mono",
              fontSize: 15,
              letterSpacing: "0.14em",
              color: MUTED,
            }}
          >
            <div style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
              <img alt="" src={dataUri(mark, "image/png")} width={116} height={32} />
              <div style={{ display: "flex", marginLeft: 20, color: BONE }}>
                ACP DESIGNS STUDIO
              </div>
            </div>
            <div style={{ display: "flex", color: BONE }}>TUSCALOOSA, AL</div>
          </div>

          {/* Headline */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "Archivo Expanded",
                fontSize: 112,
                lineHeight: 0.94,
                letterSpacing: "-0.035em",
                color: BONE,
              }}
            >
              <div style={{ display: "flex" }}>Built for</div>
              <div style={{ display: "flex" }}>real work.</div>
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 28,
                fontSize: 25,
                lineHeight: 1.45,
                color: BONE,
                maxWidth: 560,
              }}
            >
              Interactive 3D, AI-assisted property operations, and apps.
            </div>
          </div>

          {/* Proof strip */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-end",
              justifyContent: "space-between",
              borderTop: `1px solid ${RULE}`,
              paddingTop: 22,
              fontFamily: "IBM Plex Mono",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  fontSize: 13,
                  letterSpacing: "0.14em",
                  color: MUTED,
                }}
              >
                PROOF, NOT PROMISES.
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 15,
                  letterSpacing: "0.1em",
                  color: BONE,
                  marginTop: 10,
                }}
              >
                109 RENTAL UNITS · 5 COMMUNITIES · HUMAN APPROVAL BUILT IN
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                border: `1px solid ${ACCENT}`,
                background: GROUND,
                color: ACCENT,
                padding: "12px 18px",
                fontSize: 13,
                letterSpacing: "0.14em",
                lineHeight: 1.35,
              }}
            >
              <div style={{ display: "flex" }}>APPROVED</div>
              <div style={{ display: "flex" }}>BY HUMAN</div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo Expanded", data: wide, style: "normal", weight: 500 },
        { name: "Archivo", data: sans, style: "normal", weight: 400 },
        { name: "IBM Plex Mono", data: mono, style: "normal", weight: 400 },
      ],
    },
  );
}
