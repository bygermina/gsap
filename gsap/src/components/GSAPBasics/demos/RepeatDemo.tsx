import { AnimationDemo } from "../AnimationDemo/AnimationDemo";
import gsap from "gsap";

export const RepeatDemo = () => {
  const handleAnimate = (element: HTMLElement) => {
    gsap.to(element, {
      x: 200,
      duration: 1,
      repeat: 2,
      yoyo: false,
      ease: "power2.inOut"
    });
  };

  const handleReset = (element: HTMLElement) => {
    gsap.set(element, { x: 0, opacity: 1 });
  };

  return (
    <AnimationDemo
      title="repeat"
      description="Повторение анимации (repeat: 2 - всего 3 раза)"
      onAnimate={handleAnimate}
      onReset={handleReset}
      boxStyle={{
        width: 60,
        height: 60,
        background: "#ec4899",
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

