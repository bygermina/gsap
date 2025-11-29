import { useRef } from "react";
import gsap from "gsap";
import { AnimationDemo } from "../AnimationDemo/AnimationDemo";

export const MultipleTargetsDemo = () => {
  const box1Ref = useRef<HTMLDivElement>(null);
  const box2Ref = useRef<HTMLDivElement>(null);
  const box3Ref = useRef<HTMLDivElement>(null);

  const handleAnimate = () => {
    handleReset();
    // Анимация массива элементов одновременно
    gsap.to([box1Ref.current, box2Ref.current, box3Ref.current], {
      x: 200,
      rotation: 360,
      duration: 1.5,
      stagger: 0.2,
      ease: "power2.out"
    });
  };

  const handleReset = () => {
    // Сброс всех элементов
    gsap.set([box1Ref.current, box2Ref.current, box3Ref.current], {
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
      opacity: 1
    });
  };

  const boxStyle: React.CSSProperties = {
    width: 60,
    height: 60,
    borderRadius: 8
  };

  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Multiple Targets</h2>
      <AnimationDemo
        title=""
        description="GSAP может анимировать массивы элементов одновременно. Используйте массив элементов или селекторы"
        onAnimateMultiple={handleAnimate}
        onResetMultiple={handleReset}
        containerStyle={{
          display: "flex",
          justifyContent: "center",
          gap: 20,
          minHeight: 150,
          alignItems: "center"
        }}
      >
        <div ref={box1Ref} style={{ ...boxStyle, background: "#3b82f6" }} />
        <div ref={box2Ref} style={{ ...boxStyle, background: "#10b981" }} />
        <div ref={box3Ref} style={{ ...boxStyle, background: "#f59e0b" }} />
      </AnimationDemo>
    </section>
  );
};

