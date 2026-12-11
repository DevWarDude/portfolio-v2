import { ImageResponse } from "next/og";

export const alt = "Ganiu Waris — Beyond the Interface";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#f3f1eb",
        color: "#171917",
        padding: 64,
      }}
    >
      {/* Header */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 64,
            height: 64,
            backgroundColor: "#171917",
            color: "#f3f1eb",
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          W.
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 18,
            letterSpacing: 4,
            color: "#62665f",
          }}
        >
          PORTFOLIO / 2026
        </div>
      </div>

      {/* Main content */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 20,
            letterSpacing: 3,
            color: "#62665f",
            marginBottom: 24,
          }}
        >
          GANIU WARIS / SOFTWARE DEVELOPMENT
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 100,
            fontWeight: 700,
            letterSpacing: -5,
            lineHeight: 1,
          }}
        >
          Beyond the
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 100,
            fontWeight: 700,
            letterSpacing: -5,
            lineHeight: 1,
            color: "#b74424",
          }}
        >
          interface.
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 25,
            color: "#62665f",
          }}
        >
          Frontend development. Growing backend capabilities.
        </div>
      </div>

      {/* Footer */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #d9d6cd",
          paddingTop: 24,
          fontSize: 17,
          letterSpacing: 1,
        }}
      >
        <div>REACT / TYPESCRIPT / NEXT.JS / C# / .NET</div>

        <div style={{ color: "#b74424" }}>WARDUDE.</div>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
