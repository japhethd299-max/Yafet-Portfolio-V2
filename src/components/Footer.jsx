import { Radio } from "lucide-react";
import { palette, fontMono } from "../theme";

export default function Footer() {
  return (
    <footer className="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between" style={{ borderTop: `1px solid ${palette.line}` }}>
      <span style={{ fontFamily: fontMono, fontSize: "0.75rem", color: palette.muted }}>
        © {new Date().getFullYear()} yafet_demeke — end_of_file
      </span>
      <div className="flex items-center gap-1.5" style={{ fontFamily: fontMono, fontSize: "0.75rem", color: palette.green }}>
        <Radio size={12} style={{ animation: "pulse 2s ease-in-out infinite" }} /> status: online
      </div>
    </footer>
  );
}
