import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { AnimationDemo } from "../../GSAPBasics/AnimationDemo/AnimationDemo";

interface GridStaggerExampleProps {
  title: string;
  description: string;
  staggerConfig: object;
  color: string;
  rows: number;
  cols: number;
}

export const GridStaggerExample = ({
  title,
  description,
  staggerConfig,
  color,
  rows,
  cols
}: GridStaggerExampleProps) => {
  const elementsRef = useRef<(HTMLDivElement | null)[]>([]);

  const handleAnimate = () => {
    handleReset();
    const elements = elementsRef.current.filter(Boolean) as HTMLDivElement[];
    if (elements.length > 0) {
      gsap.to(elements, {
        scale: 0.3,
        duration: 0.8,
        stagger: staggerConfig,
        ease: "power2.out"
      });
    }
  };

  const handleReset = () => {
    const elements = elementsRef.current.filter(Boolean) as HTMLDivElement[];
    if (elements.length > 0) {
      gsap.set(elements, { y: 0, scale: 1, opacity: 1 });
    }
  };

  useLayoutEffect(() => {
    handleReset();
  }, []);

  const totalElements = rows * cols;

  return (
    <AnimationDemo
      title={title}
      description={description}
      onAnimateMultiple={handleAnimate}
      onResetMultiple={handleReset}
      containerStyle={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: 8,
        padding: 16,
        background: "#e5e7eb",
        borderRadius: 8
      }}
    >
      {Array.from({ length: totalElements }).map((_, index) => (
        <div
          key={index}
          ref={(el) => {
            elementsRef.current[index] = el;
          }}
          style={{
            width: "100%",
            aspectRatio: "1",
            background: color,
            borderRadius: 6
          }}
        />
      ))}
    </AnimationDemo>
  );
};

