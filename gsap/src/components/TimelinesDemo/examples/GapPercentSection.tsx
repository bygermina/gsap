import { useRef } from "react";
import gsap from "gsap";
import { TimelineExample } from "../demos/TimelineExample";

export const GapPercentSection = () => {
  const gapPercentRef = useRef<HTMLDivElement>(null);

  const handleAnimate = () => {
    gsap.set([gapPercentRef.current], { x: 0 });
    const tl = gsap.timeline();
    tl.to(gapPercentRef.current, { x: 200, duration: 1 })
      .to(gapPercentRef.current, { x: 400, duration: 2 }, "+=50%");
  };

  const handleReset = () => {
    gsap.set([gapPercentRef.current], { x: 0 });
  };

  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Gap: '+=50%'</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Задержка 50% от длительности анимации после предыдущей
      </p>
      <TimelineExample
        title="Gap: '+=50%'"
        description="Задержка 50% от длительности анимации после предыдущей"
        onAnimate={handleAnimate}
        onReset={handleReset}
        elements={[{ ref: gapPercentRef, color: "#14b8a6" }]}
      />
    </section>
  );
};

