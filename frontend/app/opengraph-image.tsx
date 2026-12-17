import { ImageResponse } from "next/og";
import { MODEL } from "@/lib/model";

export const alt = "Brain Tumor Classifier: MRI classification with EfficientNetB0";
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
          justifyContent: "space-between",
          padding: 72,
          background: "#0b0b0a",
          color: "#ecebe6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}>
          <div style={{ width: 44, height: 44, borderRadius: 22, background: "#c6f25e" }} />
          Brain Tumor Classifier
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2, maxWidth: 950 }}>
            Brain MRI classification, in seconds.
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#8e8e86" }}>
            {`EfficientNetB0 · 4 classes · ${MODEL.testAccuracy} test accuracy`}
          </div>
        </div>
        <div style={{ fontSize: 22, color: "#c6f25e", letterSpacing: 3 }}>FOR EDUCATION AND RESEARCH ONLY</div>
      </div>
    ),
    size,
  );
}
