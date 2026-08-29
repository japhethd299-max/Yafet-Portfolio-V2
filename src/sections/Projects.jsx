import { ExternalLink } from "lucide-react";
import { palette, fontMono } from "../theme";
import SectionHeading from "../components/SectionHeading";
import SeverityTag from "../components/SeverityTag";
import Reveal from "../components/Reveal";
import { PROJECTS } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-20">
      <SectionHeading index="03" title="case_files/" />
      <div className="grid md:grid-cols-2 gap-5">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.id} delay={i * 90}>
            <a
              href={p.link}
              className="group rounded-lg p-6 flex flex-col h-full transition-all hover:-translate-y-1 hover:shadow-xl"
              style={{ background: palette.panel, border: `1px solid ${palette.line}` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span style={{ fontFamily: fontMono, fontSize: "0.75rem", color: palette.muted }}>{p.id}</span>
                <SeverityTag level={p.severity} />
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: fontMono }}>{p.title}</h3>
              <p className="text-sm mb-4 flex-1" style={{ color: palette.muted, lineHeight: 1.7 }}>{p.summary}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2 flex-wrap">
                  {p.stack.map((s) => (
                    <span key={s} style={{ fontFamily: fontMono, fontSize: "0.7rem", color: palette.amber }}>#{s}</span>
                  ))}
                </div>
                <ExternalLink size={14} style={{ color: palette.muted }} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
