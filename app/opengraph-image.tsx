import { ImageResponse } from "next/og";
import { weddingConfig } from "@/config/wedding";

export const alt = weddingConfig.meta.ogTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F8F4EB",
          padding: "36px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            border: "2px solid #B08D57",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 60px",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: "10px",
              border: "1px solid rgba(176, 141, 87, 0.45)",
              display: "flex",
            }}
          />
          <div
            style={{
              fontSize: 24,
              color: "#713C42",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            {weddingConfig.sacredInvocation}
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#B08D57",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: 28,
            }}
          >
            {weddingConfig.title}
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              color: "#49382E",
              letterSpacing: "0.06em",
              lineHeight: 1.15,
            }}
          >
            {weddingConfig.couple.groom.name}
          </div>
          <div
            style={{
              fontSize: 28,
              fontStyle: "italic",
              color: "#713C42",
              margin: "12px 0",
            }}
          >
            &amp;
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              color: "#49382E",
              letterSpacing: "0.06em",
              lineHeight: 1.15,
            }}
          >
            {weddingConfig.couple.bride.name}
          </div>
          <div
            style={{
              width: 180,
              height: 1,
              backgroundColor: "#B08D57",
              margin: "28px 0 22px",
            }}
          />
          <div
            style={{
              fontSize: 26,
              color: "#49382E",
              marginBottom: 8,
              display: "flex",
            }}
          >
            {`${weddingConfig.wedding.date} • ${weddingConfig.wedding.muhurthamTime}`}
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#6D584B",
              display: "flex",
            }}
          >
            {`${weddingConfig.wedding.venueName} ${weddingConfig.wedding.venueSubName}, Thiruvananthapuram`}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
