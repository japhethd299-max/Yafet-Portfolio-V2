import { Shield, Menu, X } from "lucide-react";
import { palette, fontMono } from "../theme";
import { NAV } from "../data";

export default function Header({ active, menuOpen, setMenuOpen, scrollTo }) {
  return (
    <header
      className="sticky top-0 z-40 backdrop-blur"
      style={{ background: `${palette.bg}CC`, borderBottom: `1px solid ${palette.line}` }}
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2" style={{ fontFamily: fontMono }}>
          <Shield size={18} style={{ color: palette.amber }} />
          <span className="font-semibold tracking-tight">yafet_demeke</span>
        </div>
        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => scrollTo(n.id)}
              className="relative px-3 py-1.5 rounded text-sm transition-colors"
              style={{
                fontFamily: fontMono,
                color: active === n.id ? palette.amber : palette.muted,
                background: active === n.id ? `${palette.amber}12` : "transparent",
              }}
            >
              {n.label}
              <span
                className="absolute left-3 right-3 -bottom-[1px] h-px"
                style={{
                  background: palette.amber,
                  transform: active === n.id ? "scaleX(1)" : "scaleX(0)",
                  transition: "transform 0.3s ease",
                }}
              />
            </button>
          ))}
        </nav>
        <button className="md:hidden" onClick={() => setMenuOpen((v) => !v)} style={{ color: palette.text }}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{ maxHeight: menuOpen ? "260px" : "0px" }}
      >
        <div className="px-6 pb-4 flex flex-col gap-1">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => scrollTo(n.id)}
              className="text-left px-3 py-2 rounded text-sm"
              style={{ fontFamily: fontMono, color: active === n.id ? palette.amber : palette.muted }}
            >
              {n.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
