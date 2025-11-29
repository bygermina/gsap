import { AnimationDemo } from "../AnimationDemo/AnimationDemo";
import gsap from "gsap";

export const DurationDemo = () => {
  const handleAnimate = (element: HTMLElement) => {
    gsap.to(element, {
      x: 200,
      duration: 2,
      ease: "power2.inOut"
    });
  };

  const handleReset = (element: HTMLElement) => {
    gsap.set(element, { x: 0, opacity: 1 });
  };

  return (
    <AnimationDemo
      title="duration"
      description="Длительность анимации (2 секунды)"
      onAnimate={handleAnimate}
      onReset={handleReset}
      boxStyle={{
        width: 60,
        height: 60,
        background: "#8b5cf6",
        borderRadius: 8,
        position: "absolute",
        left: 0
      }}
      containerStyle={{
        position: "relative",
        height: 60,
        background: "#e5e7eb",
        borderRadius: 8,
        overflow: "hidden"
      }}
    />
  );
};

