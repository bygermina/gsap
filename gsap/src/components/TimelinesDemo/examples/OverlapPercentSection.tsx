import { useRef } from "react";
import gsap from "gsap";
import { TimelineExample } from "../demos/TimelineExample";

export const OverlapPercentSection = () => {
  const overlapPercentRef = useRef<HTMLDivElement>(null);

  const handleAnimate = () => {
    gsap.set([overlapPercentRef.current], { x: 0 });
    const tl = gsap.timeline();
    tl.to(overlapPercentRef.current, { x: 200, duration: 2 })
      .to(overlapPercentRef.current, { x: 400, duration: 1 }, "-=25%");
  };

  const handleReset = () => {
    gsap.set([overlapPercentRef.current], { x: 0 });
  };

  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Overlap: '-=25%'</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Перекрытие на 25% от длительности анимации
      </p>
      <TimelineExample
        title="Overlap: '-=25%'"
        description="Перекрытие на 25% от длительности анимации"
        onAnimate={handleAnimate}
        onReset={handleReset}
        elements={[{ ref: overlapPercentRef, color: "#8b5cf6" }]}
      />
    </section>
  );
};

