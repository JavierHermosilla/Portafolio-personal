import { ImageResponse } from "next/og";
import { cargo, nombre } from "@/data/perfil";

export const alt = `${nombre} · ${cargo}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: "#020617",
        borderTop: "16px solid #60a5fa",
        padding: "72px",
        color: "#f8fafc",
      }}>
        <div style={{ fontSize: 30, color: "#93c5fd" }}>Ingeniero en Informática</div>
        <div style={{ fontSize: 80, fontWeight: 700, margin: "22px 0 8px" }}>{nombre}</div>
        <div style={{ fontSize: 42, color: "#bfdbfe" }}>{cargo}</div>
      </div>
    ),
    size,
  );
}
