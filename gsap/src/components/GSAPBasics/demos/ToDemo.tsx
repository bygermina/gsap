import { AnimationDemo } from "../AnimationDemo/AnimationDemo";
import gsap from "gsap";

export const ToDemo = () => {
  const handleAnimate = (element: HTMLElement) => {
    gsap.to(element, {
      x: 200,
      duration: 1,
      ease: "power2.out"
    });
  };

  const handleReset = (element: HTMLElement) => {
    gsap.set(element, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });
  };

  return (
    <AnimationDemo
      title="gsap.to()"
      description="Анимация от текущего состояния к заданному"
      onAnimate={handleAnimate}
      onReset={handleReset}
      boxStyle={{
        width: 60,
        height: 60,
        background: "#3b82f6",
        borderRadius: 8
      }}
    />
  );
};

