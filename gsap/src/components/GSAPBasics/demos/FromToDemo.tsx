import { AnimationDemo } from "../AnimationDemo/AnimationDemo";
import gsap from "gsap";

export const FromToDemo = () => {
  const handleAnimate = (element: HTMLElement) => {
    gsap.fromTo(
      element,
      { x: -100, rotation: -180, scale: 0.5 },
      { x: 100, rotation: 180, scale: 1.5, duration: 1.5, ease: "elastic.out(1, 0.5)" }
    );
  };

  const handleReset = (element: HTMLElement) => {
    gsap.set(element, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });
  };

  return (
    <AnimationDemo
      title="gsap.fromTo()"
      description="Задаем и начальное, и конечное состояние"
      onAnimate={handleAnimate}
      onReset={handleReset}
      boxStyle={{
        width: 60,
        height: 60,
        background: "#f59e0b",
        borderRadius: 8
      }}
    />
  );
};

