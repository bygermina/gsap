import { useRef } from "react";
import gsap from "gsap";
import { TimelineExample } from "../demos/TimelineExample";

export const SequentialTimelineSection = () => {
  const greenRef = useRef<HTMLDivElement>(null);
  const purpleRef = useRef<HTMLDivElement>(null);
  const orangeRef = useRef<HTMLDivElement>(null);

  const handleAnimate = () => {
    handleReset();
    const tl = gsap.timeline();
    tl.to(greenRef.current, { x: 300, duration: 2 })
      .to(purpleRef.current, { x: 300, duration: 1 })
      .to(orangeRef.current, { x: 300, duration: 1 });
  };

  const handleReset = () => {
    gsap.set([greenRef.current, purpleRef.current, orangeRef.current], { x: 0, y: 0 });
  };

  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Последовательная анимация (Timeline)</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Твины выполняются последовательно: зеленый → фиолетовый → оранжевый. Легко изменять порядок и длительность
      </p>
      <TimelineExample
        title="Последовательная анимация (Timeline)"
        description="Твины выполняются последовательно: зеленый → фиолетовый → оранжевый. Легко изменять порядок и длительность"
        onAnimate={handleAnimate}
        onReset={handleReset}
        elements={[
          { ref: greenRef, color: "#10b981", label: "G" },
          { ref: purpleRef, color: "#8b5cf6", label: "P" },
          { ref: orangeRef, color: "#f97316", label: "O" }
        ]}
      />
    </section>
  );
};

