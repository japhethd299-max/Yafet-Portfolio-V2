import { palette, fontMono } from "../theme";

export default function SeverityTag({ level }) {
  const colors = {
    HIGH: palette.red,
    MED: palette.amber,
    LOW: palette.green,
  };
  return (
    <span
      className="px-2 py-0.5 rounded text-xs font-medium"
      style={{
        fontFamily: fontMono,
        color: colors[level],
        border: `1px solid ${colors[level]}55`,
        background: `${colors[level]}14`,
        letterSpacing: "0.05em",
      }}
    >
      {level}
    </span>
  );
}
