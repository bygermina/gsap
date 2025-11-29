import gsap from "gsap";
import { AnimationDemo } from "../AnimationDemo/AnimationDemo";

export const CSSPropertiesDemo = () => {
  const handleAnimate = (element: HTMLElement) => {
    const tl = gsap.timeline();
    tl.to(element, {
      backgroundColor: "#10b981",
      duration: 0.8
    })
      .to(element, {
        padding: "30px",
        duration: 0.8
      })
      .to(element, {
        borderRadius: "50%",
        duration: 0.8
      })
      .to(element, {
        backgroundColor: "#3b82f6",
        padding: "10px",
        borderRadius: "8px",
        duration: 0.8
      });
  };

  const handleReset = (element: HTMLElement) => {
    gsap.set(element, {
      backgroundColor: "#3b82f6",
      padding: "10px",
      borderRadius: "8px"
    });
  };

  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>CSS Properties</h2>
      <AnimationDemo
        title=""
        description="GSAP может анимировать любые CSS свойства: background-color, padding, border-radius и другие"
        onAnimate={handleAnimate}
        onReset={handleReset}
        boxStyle={{
          width: 100,
          height: 100,
          backgroundColor: "#3b82f6",
          padding: "10px",
          borderRadius: "8px",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 600
        }}
        containerStyle={{
          display: "flex",
          justifyContent: "center",
          minHeight: 150,
          alignItems: "center"
        }}
      />
    </section>
  );
};

