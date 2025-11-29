import { useRef } from "react";
import gsap from "gsap";
import { TimelineExample } from "../demos/TimelineExample";

export const TimelineDelaySection = () => {
  const delayRef1 = useRef<HTMLDivElement>(null);
  const delayRef2 = useRef<HTMLDivElement>(null);
  const delayRef3 = useRef<HTMLDivElement>(null);

  const handleAnimate = () => {
    handleReset();
    const tl = gsap.timeline({ delay: 1 });
    tl.to(delayRef1.current, { x: 300, duration: 1 })
      .to(delayRef2.current, { x: 300, duration: 1 })
      .to(delayRef3.current, { x: 300, duration: 1 });
  };

  const handleReset = () => {
    gsap.set([delayRef1.current, delayRef2.current, delayRef3.current], { x: 0 });
  };

  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Delay</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Задержка перед началом всей последовательности
      </p>
      <TimelineExample
        title="delay: 1"
        description="Задержка 1 секунда перед началом всей последовательности"
        onAnimate={handleAnimate}
        onReset={handleReset}
        elements={[
          { ref: delayRef1, color: "#8b5cf6", label: "1" },
          { ref: delayRef2, color: "#ec4899", label: "2" },
          { ref: delayRef3, color: "#14b8a6", label: "3" }
        ]}
      />
    </section>
  );
};

