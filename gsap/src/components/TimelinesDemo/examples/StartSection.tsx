import { useRef } from "react";
import gsap from "gsap";
import { TimelineExample } from "../demos/TimelineExample";

export const StartSection = () => {
  const startRef1 = useRef<HTMLDivElement>(null);
  const startRef2 = useRef<HTMLDivElement>(null);

  const handleAnimate = () => {
    gsap.set([startRef1.current, startRef2.current], { x: 0 });
    const tl = gsap.timeline();
    tl.to(startRef1.current, { x: 300, duration: 2 })
      .to(startRef2.current, { x: 300, duration: 1 }, "<");
  };

  const handleReset = () => {
    gsap.set([startRef1.current, startRef2.current], { x: 0 });
  };

  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Start: {"'<'"}</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Анимация начинается одновременно с началом предыдущей анимации
      </p>
      <TimelineExample
        title="Start: '<'"
        description="Анимация начинается одновременно с началом предыдущей анимации"
        onAnimate={handleAnimate}
        onReset={handleReset}
        elements={[
          { ref: startRef1, color: "#3b82f6", label: "1" },
          { ref: startRef2, color: "#10b981", label: "2" }
        ]}
      />
    </section>
  );
};

