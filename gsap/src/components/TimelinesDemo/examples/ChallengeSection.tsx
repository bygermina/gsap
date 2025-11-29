import { useRef } from "react";
import gsap from "gsap";
import { TimelineExample } from "../demos/TimelineExample";

export const ChallengeSection = () => {
  const boxARef = useRef<HTMLDivElement>(null);
  const boxBRef = useRef<HTMLDivElement>(null);

  const handleAnimate = () => {
    gsap.set([boxARef.current, boxBRef.current], { x: 0 });
    const tl = gsap.timeline();
    // Position box a 3 seconds into the timeline
    tl.to(boxARef.current, { x: 300, duration: 2 }, 3);
    // Position box b 2 seconds after the end of box a
    tl.to(boxBRef.current, { x: 300, duration: 1 }, "+=2");
  };

  const handleReset = () => {
    gsap.set([boxARef.current, boxBRef.current], { x: 0 });
  };

  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Challenge</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Задача: Position box a 3 seconds into the timeline. Position box b 2 seconds after the end of box a.
      </p>
      <div style={{ display: "grid", gap: 24 }}>
        <TimelineExample
          title="Challenge решение"
          description="Box A начинается на 3 секунде, Box B - через 2 секунды после окончания Box A"
          onAnimate={handleAnimate}
          onReset={handleReset}
          elements={[
            { ref: boxARef, color: "#3b82f6", label: "A" },
            { ref: boxBRef, color: "#10b981", label: "B" }
          ]}
        />
      </div>
    </section>
  );
};

