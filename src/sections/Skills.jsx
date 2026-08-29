import { ScanLine } from "lucide-react";
import { palette, fontMono } from "../theme";
import SectionHeading from "../components/SectionHeading";
import SkillBar from "../components/SkillBar";
import Reveal from "../components/Reveal";
import { SKILLS, TOOLS } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-6 py-20">
      <SectionHeading index="02" title="skills.log" />
      <div className="grid md:grid-cols-2 gap-x-16">
        {SKILLS.map((s, i) => (
          <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 80} />
        ))}
      </div>
      <Reveal delay={100}>
        <div className="mt-10">
          <div className="flex items-center gap-2 mb-4" style={{ fontFamily: fontMono, fontSize: "0.8rem", color: palette.amber }}>
            <ScanLine size={14} /> TOOLKIT
          </div>
          <div className="flex flex-wrap gap-2">
            {TOOLS.map((t, i) => (
              <span
                key={t}
                className="px-3 py-1.5 rounded text-sm transition-transform hover:-translate-y-0.5"
                style={{
                  fontFamily: fontMono,
                  color: palette.text,
                  background: palette.panel,
                  border: `1px solid ${palette.line}`,
                  animation: `chipIn 0.5s cubic-bezier(0.16,1,0.3,1) ${i * 40}ms both`,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
