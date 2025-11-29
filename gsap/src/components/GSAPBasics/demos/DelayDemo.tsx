import { AnimationDemo } from "../AnimationDemo/AnimationDemo";
import gsap from "gsap";

export const DelayDemo = () => {
  const handleAnimate = (element: HTMLElement) => {
    gsap.to(element, {
      x: 200,
      duration: 1,
      delay: 1.5,
      ease: "power2.out"
    });
  };

  const handleReset = (element: HTMLElement) => {
    gsap.set(element, { x: 0, opacity: 1 });
  };

  return (
    <AnimationDemo
      title="delay"
      description="Задержка перед началом анимации (delay: 1.5s)"
      onAnimate={handleAnimate}
      onReset={handleReset}
      boxStyle={{
        width: 60,
        height: 60,
        background: "#f97316",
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

