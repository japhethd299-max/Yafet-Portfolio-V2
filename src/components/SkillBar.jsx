import { useEffect, useRef, useState } from "react";
import { palette, fontMono } from "../theme";

export default function SkillBar({ name, level, delay }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !seen) {
          setSeen(true);
          setTimeout(() => setWidth(level), delay);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [seen, level, delay]);

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between mb-1.5" style={{ fontFamily: fontMono, fontSize: "0.8rem" }}>
        <span style={{ color: palette.text }}>{name}</span>
        <span style={{ color: palette.amber }}>{width}%</span>
      </div>
      <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: palette.line }}>
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%`, background: `linear-gradient(90deg, ${palette.amberDim}, ${palette.amber})` }}
        />
      </div>
    </div>
  );
}
