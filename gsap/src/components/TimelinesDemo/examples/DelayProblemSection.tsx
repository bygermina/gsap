import { useRef } from "react";
import gsap from "gsap";
import { TimelineExample } from "../demos/TimelineExample";

export const DelayProblemSection = () => {
  const delayGreenRef = useRef<HTMLDivElement>(null);
  const delayPurpleRef = useRef<HTMLDivElement>(null);
  const delayOrangeRef = useRef<HTMLDivElement>(null);

  const handleAnimate = () => {
    handleReset();
    gsap.to(delayGreenRef.current, { x: 300, duration: 2 });
    gsap.to(delayPurpleRef.current, { x: 300, duration: 1, delay: 1 });
    gsap.to(delayOrangeRef.current, { x: 300, duration: 1 });
  };

  const handleReset = () => {
    gsap.set([delayGreenRef.current, delayPurpleRef.current, delayOrangeRef.current], { x: 0 });
  };

  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Проблема с delay</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Использование delay вместо timeline - хрупкий подход. При изменении длительности первой анимации нужно пересчитывать все delays
      </p>
      <TimelineExample
        title="Проблема с delay"
        description="Использование delay вместо timeline - хрупкий подход. При изменении длительности первой анимации нужно пересчитывать все delays"
        onAnimate={handleAnimate}
        onReset={handleReset}
        elements={[
          { ref: delayGreenRef, color: "#10b981", label: "G" },
          { ref: delayPurpleRef, color: "#8b5cf6", label: "P" },
          { ref: delayOrangeRef, color: "#f97316", label: "O" }
        ]}
      />
    </section>
  );
};

