import { useReveal } from "../hooks/useReveal";

// Wrap any block in <Reveal> to fade + slide it up as it enters the
// viewport. `delay` (ms) staggers multiple children in a list.
export default function Reveal({ children, delay = 0, y = 24, className = "", style = {} }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : `translateY(${y}px)`,
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
