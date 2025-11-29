import gsap from "gsap";
import { AnimationDemo } from "../../GSAPBasics/AnimationDemo/AnimationDemo";

interface EasingExampleProps {
  title: string;
  description: string;
  ease: string;
  color: string;
}

export const EasingExample = ({ title, description, ease, color }: EasingExampleProps) => {
  const handleAnimate = (element: HTMLElement) => {
    gsap.to(element, {
      x: 300,
      duration: 2,
      ease: ease
    });
  };

  const handleReset = (element: HTMLElement) => {
    gsap.set(element, { x: 0 });
  };

  return (
    <AnimationDemo
      title={title}
      description={description}
      onAnimate={handleAnimate}
      onReset={handleReset}
      boxStyle={{
        width: 60,
        height: 60,
        background: color,
        borderRadius: 8,
        position: "absolute",
        left: 0
      }}
      containerStyle={{
        position: "relative",
        height: 80,
        background: "#e5e7eb",
        borderRadius: 8,
        overflow: "hidden"
      }}
    />
  );
};

