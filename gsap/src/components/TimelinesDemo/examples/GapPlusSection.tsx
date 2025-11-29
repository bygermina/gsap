import { useRef } from "react";
import gsap from "gsap";
import { TimelineExample } from "../demos/TimelineExample";

export const GapPlusSection = () => {
  const gapRef = useRef<HTMLDivElement>(null);

  const handleAnimate = () => {
    gsap.set([gapRef.current], { x: 0 });
    const tl = gsap.timeline();
    tl.to(gapRef.current, { x: 200, duration: 1 })
      .to(gapRef.current, { x: 400, duration: 1 }, "+=1");
  };

  const handleReset = () => {
    gsap.set([gapRef.current], { x: 0 });
  };

  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Gap: '+=1'</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Задержка 1 секунда после окончания предыдущей анимации
      </p>
      <TimelineExample
        title="Gap: '+=1'"
        description="Задержка 1 секунда после окончания предыдущей анимации"
        onAnimate={handleAnimate}
        onReset={handleReset}
        elements={[{ ref: gapRef, color: "#10b981" }]}
      />
    </section>
  );
};

