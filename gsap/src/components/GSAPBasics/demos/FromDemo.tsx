import { AnimationDemo } from "../AnimationDemo/AnimationDemo";
import gsap from "gsap";

export const FromDemo = () => {
  const handleAnimate = (element: HTMLElement) => {
    gsap.from(element, {
      x: -200,
      opacity: 0,
      duration: 1,
      ease: "power2.out"
    });
  };

  const handleReset = (element: HTMLElement) => {
    gsap.set(element, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });
  };

  return (
    <AnimationDemo
      title="gsap.from()"
      description="Анимация от заданного состояния к текущему"
      onAnimate={handleAnimate}
      onReset={handleReset}
      boxStyle={{
        width: 60,
        height: 60,
        background: "#10b981",
        borderRadius: 8
      }}
    />
  );
};

