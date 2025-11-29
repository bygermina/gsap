import { useRef } from "react";
import gsap from "gsap";
import { TimelineExample } from "../demos/TimelineExample";

export const OverlapMinusSection = () => {
  const overlapRef = useRef<HTMLDivElement>(null);

  const handleAnimate = () => {
    gsap.set([overlapRef.current], { x: 0 });
    const tl = gsap.timeline();
    tl.to(overlapRef.current, { x: 200, duration: 2 })
      .to(overlapRef.current, { x: 400, duration: 1 }, "-=1");
  };

  const handleReset = () => {
    gsap.set([overlapRef.current], { x: 0 });
  };

  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Overlap: '-=1'</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Перекрытие на 1 секунду - начинается за 1 секунду до окончания предыдущей
      </p>
      <TimelineExample
        title="Overlap: '-=1'"
        description="Перекрытие на 1 секунду - начинается за 1 секунду до окончания предыдущей"
        onAnimate={handleAnimate}
        onReset={handleReset}
        elements={[{ ref: overlapRef, color: "#f59e0b" }]}
      />
    </section>
  );
};

