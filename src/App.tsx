import { GridScan } from "./components/GridScan";

export default function App() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#050507", // 🔥 IMPORTANT
        overflow: "hidden",
      }}
    >
      <GridScan
        linesColor="#392e4e"
        scanColor="#0000FF"
        lineThickness={1}
        gridScale={0.1}
        lineJitter={0.1}
        scanGlow={0.5}
        scanSoftness={2}
        enablePost={true}
        chromaticAberration={0.002}
        noiseIntensity={0.01}
        enableWebcam={false}
        showPreview={false}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}
