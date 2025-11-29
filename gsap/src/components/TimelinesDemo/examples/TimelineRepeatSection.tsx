import { useRef } from "react";
import gsap from "gsap";
import { TimelineExample } from "../demos/TimelineExample";

export const TimelineRepeatSection = () => {
  const repeatRef1 = useRef<HTMLDivElement>(null);
  const repeatRef2 = useRef<HTMLDivElement>(null);
  const repeatRef3 = useRef<HTMLDivElement>(null);

  const handleAnimate = () => {
    handleReset();
    const tl = gsap.timeline({ repeat: 2, yoyo: true });
    tl.to(repeatRef1.current, { x: 300, duration: 1 })
      .to(repeatRef2.current, { x: 300, duration: 1 })
      .to(repeatRef3.current, { x: 300, duration: 1 });
  };

  const handleReset = () => {
    gsap.set([repeatRef1.current, repeatRef2.current, repeatRef3.current], { x: 0 });
  };

  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Repeat и Yoyo</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Вся последовательность повторяется с обратным воспроизведением
      </p>
      <TimelineExample
        title="repeat: 2, yoyo: true"
        description="Вся последовательность повторяется 2 раза с обратным воспроизведением"
        onAnimate={handleAnimate}
        onReset={handleReset}
        elements={[
          { ref: repeatRef1, color: "#3b82f6", label: "1" },
          { ref: repeatRef2, color: "#10b981", label: "2" },
          { ref: repeatRef3, color: "#f59e0b", label: "3" }
        ]}
      />
    </section>
  );
};

