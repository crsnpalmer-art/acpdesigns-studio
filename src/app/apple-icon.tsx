import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Screening room ground with the header's ACP mark, matching favicon.ico.
// The mark is 660 x 182, so it is sized by width and keeps that shape.
const GROUND = "#0b0c0e";
const MARK_WIDTH = 132;
const MARK_HEIGHT = Math.round((MARK_WIDTH * 182) / 660);

export default async function AppleIcon() {
  const mark = await readFile(join(process.cwd(), "public/studio/acp-mark-light.png"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: GROUND,
        }}
      >
        <img
          alt=""
          src={`data:image/png;base64,${mark.toString("base64")}`}
          width={MARK_WIDTH}
          height={MARK_HEIGHT}
          style={{ width: MARK_WIDTH, height: MARK_HEIGHT }}
        />
      </div>
    ),
    { ...size },
  );
}
