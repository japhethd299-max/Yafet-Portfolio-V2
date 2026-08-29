import { palette, fontMono } from "../theme";

export default function Eyebrow({ children }) {
  return (
    <div
      className="flex items-center gap-2 mb-4"
      style={{ color: palette.amber, fontFamily: fontMono, fontSize: "0.8rem", letterSpacing: "0.15em" }}
    >
      <span>&gt;</span>
      <span>{children}</span>
      <span className="inline-block w-2 h-3" style={{ background: palette.amber, animation: "blink 1.1s steps(1) infinite" }} />
    </div>
  );
}
