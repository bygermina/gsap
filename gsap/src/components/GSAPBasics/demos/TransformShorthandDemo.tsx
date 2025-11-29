import gsap from "gsap";
import { AnimationDemo } from "../AnimationDemo/AnimationDemo";

export const TransformShorthandDemo = () => {
  const handleAnimate = (element: HTMLElement) => {
    const tl = gsap.timeline();
    tl.to(element, {
      x: 100,
      duration: 0.8
    })
      .to(element, {
        y: 50,
        duration: 0.8
      })
      .to(element, {
        rotation: 360,
        duration: 1
      })
      .to(element, {
        scale: 1.5,
        duration: 0.8
      })
      .to(element, {
        opacity: 0.3,
        duration: 0.8
      })
      .to(element, {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        opacity: 1,
        duration: 0.8
      });
  };

  const handleReset = (element: HTMLElement) => {
    gsap.set(element, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });
  };

  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Transform shorthand</h2>
      <AnimationDemo
        title=""
        description="x, y, rotation, scale, opacity и другие свойства"
        onAnimate={handleAnimate}
        onReset={handleReset}
        boxStyle={{
          width: 80,
          height: 80,
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          borderRadius: 12,
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
        }}
        containerStyle={{
          display: "flex",
          justifyContent: "center",
          minHeight: 200,
          alignItems: "center"
        }}
      />
    </section>
  );
};

