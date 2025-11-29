import { useLayoutEffect } from "react";
import { AnimationDemo } from "../../GSAPBasics/AnimationDemo/AnimationDemo";

interface TimelineExampleProps {
  title: string;
  description: string;
  onAnimate: () => void;
  onReset: () => void;
  elements: Array<{ ref: React.RefObject<HTMLDivElement | null>; color: string; label?: string }>;
}

export const TimelineExample = ({ title, description, onAnimate, onReset, elements }: TimelineExampleProps) => {
  useLayoutEffect(() => {
    onReset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimationDemo
      title={title}
      description={description}
      onAnimateMultiple={onAnimate}
      onResetMultiple={onReset}
      containerStyle={{
        position: "relative",
        minHeight: 150,
        background: "#e5e7eb",
        borderRadius: 8,
        overflow: "visible",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: 20,
        padding: "20px"
      }}
    >
      {elements.map((element, index) => (
        <div
          key={index}
          ref={element.ref}
          style={{
            width: 60,
            height: 60,
            background: element.color,
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontWeight: 600,
            fontSize: 12
          }}
        >
          {element.label || index + 1}
        </div>
      ))}
    </AnimationDemo>
  );
};

