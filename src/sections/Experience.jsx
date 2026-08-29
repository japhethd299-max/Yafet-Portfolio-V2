import { palette, fontMono } from "../theme";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { LOG } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-6 py-20">
      <SectionHeading index="04" title="~/timeline" />
      <div className="relative pl-8" style={{ borderLeft: `1px solid ${palette.line}` }}>
        {LOG.map((entry, i) => (
          <Reveal key={i} delay={i * 120} y={16}>
            <div className="relative pb-10 last:pb-0">
              <div
                className="absolute -left-[41px] top-1 w-3.5 h-3.5 rounded-full"
                style={{ background: palette.bg, border: `2px solid ${palette.amber}` }}
              />
              <div style={{ fontFamily: fontMono, fontSize: "0.75rem", color: palette.amber }} className="mb-1">
                {entry.time}
              </div>
              <h3 className="font-semibold mb-1">{entry.title}</h3>
              <div className="text-sm mb-1" style={{ color: palette.muted }}>{entry.org}</div>
              <p className="text-sm" style={{ color: palette.muted, lineHeight: 1.7 }}>{entry.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
