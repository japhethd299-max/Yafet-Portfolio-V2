import { ChevronRight } from "lucide-react";
import { palette, fontMono } from "../theme";
import Eyebrow from "../components/Eyebrow";
import TerminalHero from "../components/TerminalHero";

export default function Hero({ scrollTo }) {
  return (
    <section
      id="home"
      className="relative max-w-5xl mx-auto px-6 pt-16 md:pt-24 pb-20 grid md:grid-cols-2 gap-12 items-center"
    >
      <div
        style={{
          animation: "heroIn 0.8s cubic-bezier(0.16,1,0.3,1) both",
        }}
      >
        <Eyebrow>SECURE_CONNECTION_ESTABLISHED</Eyebrow>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4" style={{ fontFamily: fontMono }}>
          Yafet Demeke
        </h1>
        <p className="text-lg md:text-xl mb-6" style={{ color: palette.muted }}>
          Cybersecurity student focused on <span style={{ color: palette.text }}>network defense</span>,{" "}
          <span style={{ color: palette.text }}>applied cryptography</span>, and finding the gap before someone else does.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => scrollTo("projects")}
            className="flex items-center gap-2 px-5 py-2.5 rounded font-medium transition-transform hover:-translate-y-0.5"
            style={{ background: palette.amber, color: "#0B0F14", fontFamily: fontMono, fontSize: "0.9rem" }}
          >
            View case files <ChevronRight size={16} />
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="flex items-center gap-2 px-5 py-2.5 rounded font-medium transition-colors"
            style={{ border: `1px solid ${palette.line}`, color: palette.text, fontFamily: fontMono, fontSize: "0.9rem" }}
          >
            Get in touch
          </button>
        </div>
      </div>
      <div
        className="flex justify-center md:justify-end"
        style={{ animation: "heroIn 0.8s cubic-bezier(0.16,1,0.3,1) 0.15s both" }}
      >
        <TerminalHero />
      </div>
    </section>
  );
}
