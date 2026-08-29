import { useEffect, useState } from "react";
import { palette, fontMono } from "../theme";

export default function TerminalHero() {
  const lines = [
    "$ whoami",
    "yafet_demeke",
    "$ cat role.txt",
    "Cybersecurity Student — network defense & applied crypto",
    "$ ./scan_status --self",
    "Status: ONLINE · Open to internship & CTF collabs",
  ];
  const [visibleLines, setVisibleLines] = useState([]);
  const [charIndex, setCharIndex] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= lines.length) return;
    const current = lines[lineIndex];
    if (charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), lineIndex % 2 === 0 ? 35 : 14);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setVisibleLines((v) => [...v, current]);
        setLineIndex((l) => l + 1);
        setCharIndex(0);
      }, 260);
      return () => clearTimeout(t);
    }
  }, [charIndex, lineIndex]);

  const currentPartial = lineIndex < lines.length ? lines[lineIndex].slice(0, charIndex) : null;

  return (
    <div
      className="rounded-lg overflow-hidden w-full max-w-xl relative"
      style={{
        border: `1px solid ${palette.line}`,
        background: palette.panel,
        boxShadow: "0 30px 60px -20px rgba(0,0,0,0.6)",
        animation: "terminalFloat 6s ease-in-out infinite",
      }}
    >
      <div
        className="flex items-center gap-2 px-4 py-2.5"
        style={{ borderBottom: `1px solid ${palette.line}`, background: palette.panel2 }}
      >
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF6B6B55" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#FFB45455" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#5FD98A55" }} />
        </div>
        <span style={{ fontFamily: fontMono, fontSize: "0.7rem", color: palette.muted }} className="ml-2">
          session — secure_shell
        </span>
      </div>
      {/* scanline sweep */}
      <div
        className="absolute left-0 right-0 h-16 pointer-events-none"
        style={{
          background: `linear-gradient(${palette.amber}10, transparent)`,
          animation: "scanline 4.5s linear infinite",
        }}
      />
      <div className="p-5 min-h-[220px]" style={{ fontFamily: fontMono, fontSize: "0.85rem", lineHeight: 1.9 }}>
        {visibleLines.map((l, i) => (
          <div key={i} style={{ color: l.startsWith("$") ? palette.muted : palette.text }}>
            {l.startsWith("$") ? <span style={{ color: palette.amber }}>{l}</span> : l}
          </div>
        ))}
        {currentPartial !== null && (
          <div style={{ color: lines[lineIndex].startsWith("$") ? palette.amber : palette.text }}>
            {currentPartial}
            <span className="inline-block w-2 h-3 ml-0.5" style={{ background: palette.amber, animation: "blink 1s steps(1) infinite" }} />
          </div>
        )}
      </div>
    </div>
  );
}
