import { useReveal } from "../hooks/useReveal";
import { palette, fontMono } from "../theme";

export default function SectionHeading({ index, title }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className="flex items-baseline gap-3 mb-10">
      <span style={{ fontFamily: fontMono, color: palette.amberDim, fontSize: "0.85rem" }}>{index}</span>
      <h2
        className="text-2xl md:text-3xl font-semibold"
        style={{ fontFamily: fontMono, color: palette.text, letterSpacing: "0.01em" }}
      >
        {title}
      </h2>
      <div
        className="flex-1 h-px ml-2"
        style={{
          background: palette.line,
          transformOrigin: "left",
          transform: visible ? "scaleX(1)" : "scaleX(0)",
          transition: "transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s",
        }}
      />
    </div>
  );
}
