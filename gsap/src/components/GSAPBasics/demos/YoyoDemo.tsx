import { AnimationDemo } from "../AnimationDemo/AnimationDemo";
import gsap from "gsap";

export const YoyoDemo = () => {
  const handleAnimate = (element: HTMLElement) => {
    gsap.to(element, {
      x: 200,
      duration: 1,
      repeat: 1,
      yoyo: true,
      ease: "power2.inOut"
    });
  };

  const handleReset = (element: HTMLElement) => {
    gsap.set(element, { x: 0, opacity: 1 });
  };

  return (
    <AnimationDemo
      title="yoyo"
      description="Обратное воспроизведение анимации (yoyo: true)"
      onAnimate={handleAnimate}
      onReset={handleReset}
      boxStyle={{
        width: 60,
        height: 60,
        background: "#14b8a6",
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

