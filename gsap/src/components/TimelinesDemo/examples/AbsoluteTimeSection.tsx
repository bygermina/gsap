import { useRef } from "react";
import gsap from "gsap";
import { TimelineExample } from "../demos/TimelineExample";

export const AbsoluteTimeSection = () => {
  const absoluteRef = useRef<HTMLDivElement>(null);

  const handleAnimate = () => {
    gsap.set([absoluteRef.current], { x: 0 });
    const tl = gsap.timeline();
    tl.to(absoluteRef.current, { x: 300, duration: 2 }, 1);
  };

  const handleReset = () => {
    gsap.set([absoluteRef.current], { x: 0 });
  };

  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Абсолютное время</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Абсолютное время (в секундах) от начала таймлайна
      </p>
      <TimelineExample
        title="Абсолютное время: 1"
        description="Анимация начинается ровно через 1 секунду от начала таймлайна"
        onAnimate={handleAnimate}
        onReset={handleReset}
        elements={[{ ref: absoluteRef, color: "#3b82f6" }]}
      />
    </section>
  );
};

