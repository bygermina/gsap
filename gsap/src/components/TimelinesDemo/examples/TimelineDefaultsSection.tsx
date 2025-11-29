import { useRef } from "react";
import gsap from "gsap";
import { TimelineExample } from "../demos/TimelineExample";

export const TimelineDefaultsSection = () => {
  const greenRef = useRef<HTMLDivElement>(null);
  const purpleRef = useRef<HTMLDivElement>(null);
  const orangeRef = useRef<HTMLDivElement>(null);

  const handleAnimate = () => {
    handleReset();
    const tl = gsap.timeline({
      defaults: { duration: 1 }
    });
    tl.to(greenRef.current, { x: 300 })
      .to(purpleRef.current, { x: 300, scale: 0.2 })
      .to(orangeRef.current, { x: 300, scale: 2, y: 20 });
  };

  const handleReset = () => {
    gsap.set([greenRef.current, purpleRef.current, orangeRef.current], { x: 0, y: 0, scale: 1 });
  };

  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Timeline Defaults</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Используйте defaults для установки общих свойств для всех дочерних твинов в таймлайне
      </p>
      <div style={{ display: "grid", gap: 24 }}>
        <TimelineExample
          title="defaults: { duration: 1 }"
          description="Все твины наследуют duration: 1 из defaults, не нужно повторять для каждого"
          onAnimate={handleAnimate}
          onReset={handleReset}
          elements={[
            { ref: greenRef, color: "#10b981", label: "G" },
            { ref: purpleRef, color: "#8b5cf6", label: "P" },
            { ref: orangeRef, color: "#f97316", label: "O" }
          ]}
        />
      </div>
    </section>
  );
};

