import { FileWarning } from "lucide-react";
import { palette, fontMono } from "../theme";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

export default function About() {
  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-20">
      <SectionHeading index="01" title="about.md" />
      <div className="grid md:grid-cols-3 gap-10">
        <Reveal className="md:col-span-2 space-y-4" style={{ color: palette.muted }}>
          <div className="space-y-4" style={{ color: palette.muted, lineHeight: 1.8 }}>
            <p>
              I'm Yafet, a cybersecurity student who likes taking systems apart to understand how they break —
              then figuring out how to stop that from happening to someone else. Most of my learning happens
              outside the classroom: home-lab builds, CTF challenges, and reading incident write-ups line by line.
            </p>
            <p>
              I'm especially interested in the overlap between <span style={{ color: palette.text }}>network security</span>{" "}
              and <span style={{ color: palette.text }}>defensive tooling</span> — the kind of work where a small
              misconfiguration is the difference between a quiet Tuesday and an incident report.
            </p>
            <p>
              Right now I'm looking for internships, CTF teams, and open-source security projects to contribute to.
            </p>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="rounded-lg p-5" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
            <div className="flex items-center gap-2 mb-4" style={{ fontFamily: fontMono, fontSize: "0.8rem", color: palette.amber }}>
              <FileWarning size={14} /> QUICK_FACTS
            </div>
            <ul className="space-y-3 text-sm" style={{ color: palette.muted }}>
              <li className="flex justify-between"><span>Focus</span><span style={{ color: palette.text }}>Network Sec</span></li>
              <li className="flex justify-between"><span>Status</span><span style={{ color: palette.green }}>Open to work</span></li>
              <li className="flex justify-between"><span>Base</span><span style={{ color: palette.text }}>Addis Ababa, ET</span></li>
              <li className="flex justify-between"><span>Platform</span><span style={{ color: palette.text }}>Linux</span></li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
