import { AnimationDemo } from "../AnimationDemo/AnimationDemo";
import gsap from "gsap";

export const SetDemo = () => {
  const handleAnimate = (element: HTMLElement) => {
    gsap.set(element, {
      x: 150,
      rotation: 45,
      scale: 1.2
    });
  };

  const handleReset = (element: HTMLElement) => {
    gsap.set(element, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });
  };

  return (
    <AnimationDemo
      title="gsap.set()"
      description="Мгновенная установка свойств (без анимации)"
      onAnimate={handleAnimate}
      onReset={handleReset}
      boxStyle={{
        width: 60,
        height: 60,
        background: "#ef4444",
        borderRadius: 8
      }}
    />
  );
};

