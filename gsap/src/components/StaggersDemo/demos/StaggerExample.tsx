import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { AnimationDemo } from "../../GSAPBasics/AnimationDemo/AnimationDemo";

interface StaggerExampleProps {
  title: string;
  description: string;
  staggerConfig: number | object | ((index: number) => number);
  color: string;
  elementCount?: number;
}

export const StaggerExample = ({
  title,
  description,
  staggerConfig,
  color,
  elementCount = 5
}: StaggerExampleProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<(HTMLDivElement | null)[]>([]);

  const handleAnimate = () => {
    handleReset();
    const elements = elementsRef.current.filter(Boolean) as HTMLDivElement[];
    if (elements.length > 0) {
      gsap.to(elements, {
        y: 100,
        duration: 1,
        stagger: staggerConfig,
        ease: "power2.out"
      });
    }
  };

  const handleReset = () => {
    const elements = elementsRef.current.filter(Boolean) as HTMLDivElement[];
    if (elements.length > 0) {
      gsap.set(elements, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });
    }
  };

  useLayoutEffect(() => {
    handleReset();
  }, []);

  return (
    <AnimationDemo
      title={title}
      description={description}
      onAnimateMultiple={handleAnimate}
      onResetMultiple={handleReset}
      containerStyle={{
        position: "relative",
        minHeight: 200,
        background: "#e5e7eb",
        borderRadius: 8,
        overflow: "visible",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: 10,
        padding: "10px"
      }}
    >
      <div ref={containerRef} style={{ display: "flex", gap: 10, alignItems: "center" }}>
        {Array.from({ length: elementCount }).map((_, index) => (
          <div
            key={index}
            ref={(el) => {
              elementsRef.current[index] = el;
            }}
            style={{
              width: 50,
              height: 50,
              background: color,
              borderRadius: 8
            }}
          />
        ))}
      </div>
    </AnimationDemo>
  );
};

