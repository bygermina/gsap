import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { EasingInSection } from "./examples/EasingInSection";
import { EasingOutSection } from "./examples/EasingOutSection";
import { EasingInOutSection } from "./examples/EasingInOutSection";
import { Power2Section } from "./examples/Power2Section";
import { Power3Section } from "./examples/Power3Section";
import { Power4Section } from "./examples/Power4Section";
import { ElasticBounceSection } from "./sections/ElasticBounceSection";
import { BackEasingSection } from "./sections/BackEasingSection";
import { CircSection } from "./examples/CircSection";
import { ExpoSection } from "./examples/ExpoSection";
import { SineSection } from "./examples/SineSection";
import { StepsSection } from "./examples/StepsSection";
import { ComparisonSection } from "./sections/ComparisonSection";

export const EasingDemo = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          duration: 0.8,
          ease: "power3.out"
        }
      });

      tl.from(".easing-title", {
        y: 40,
        opacity: 0
      })
        .from(
          ".easing-subtitle",
          {
            y: 30,
            opacity: 0
          },
          "-=0.4"
        )
        .from(
          ".easing-section",
          {
            y: 20,
            opacity: 0,
            stagger: 0.12
          },
          "-=0.3"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} style={{ padding: "40px 20px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h1 className="easing-title" style={{ fontSize: 48, marginBottom: 16, color: "#1a1a1a" }}>
          GSAP Easing
        </h1>
        <p className="easing-subtitle" style={{ fontSize: 18, color: "#666" }}>
          Демонстрация различных типов easing из официальной документации
        </p>
      </div>

      <div style={{ display: "grid", gap: 32 }}>
        <div className="easing-section">
          <EasingInSection />
        </div>
        <div className="easing-section">
          <EasingOutSection />
        </div>
        <div className="easing-section">
          <EasingInOutSection />
        </div>
        <div className="easing-section">
          <Power2Section />
        </div>
        <div className="easing-section">
          <Power3Section />
        </div>
        <div className="easing-section">
          <Power4Section />
        </div>
        <div className="easing-section">
          <ElasticBounceSection />
        </div>
        <div className="easing-section">
          <BackEasingSection />
        </div>
        <div className="easing-section">
          <CircSection />
        </div>
        <div className="easing-section">
          <ExpoSection />
        </div>
        <div className="easing-section">
          <SineSection />
        </div>
        <div className="easing-section">
          <StepsSection />
        </div>
        <div className="easing-section">
          <ComparisonSection />
        </div>
      </div>
    </div>
  );
};

