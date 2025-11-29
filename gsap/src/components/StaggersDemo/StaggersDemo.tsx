import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { SimpleStaggerSection } from "./sections/SimpleStaggerSection";
import { EachSection } from "./examples/EachSection";
import { AmountSection } from "./examples/AmountSection";
import { FromCenterSection } from "./examples/FromCenterSection";
import { FromStartSection } from "./examples/FromStartSection";
import { FromEndSection } from "./examples/FromEndSection";
import { FromRandomSection } from "./examples/FromRandomSection";
import { FromEdgesSection } from "./examples/FromEdgesSection";
import { FromIndexSection } from "./examples/FromIndexSection";
import { StaggerEaseSection } from "./examples/StaggerEaseSection";
import { GridStaggerSection } from "./sections/GridStaggerSection";
import { FunctionStaggerSection } from "./sections/FunctionStaggerSection";
import { RepeatYoyoSection } from "./sections/RepeatYoyoSection";

export const StaggersDemo = () => {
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

      tl.from(".stagger-title", {
        y: 40,
        opacity: 0
      })
        .from(
          ".stagger-subtitle",
          {
            y: 30,
            opacity: 0
          },
          "-=0.4"
        )
        .from(
          ".stagger-section",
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
        <h1 className="stagger-title" style={{ fontSize: 48, marginBottom: 16, color: "#1a1a1a" }}>
          GSAP Staggers
        </h1>
        <p className="stagger-subtitle" style={{ fontSize: 18, color: "#666" }}>
          Демонстрация возможностей stagger анимаций из официальной документации
        </p>
      </div>

      <div style={{ display: "grid", gap: 32 }}>
        <div className="stagger-section">
          <SimpleStaggerSection />
        </div>
        <div className="stagger-section">
          <EachSection />
        </div>
        <div className="stagger-section">
          <AmountSection />
        </div>
        <div className="stagger-section">
          <FromCenterSection />
        </div>
        <div className="stagger-section">
          <FromStartSection />
        </div>
        <div className="stagger-section">
          <FromEndSection />
        </div>
        <div className="stagger-section">
          <FromRandomSection />
        </div>
        <div className="stagger-section">
          <FromEdgesSection />
        </div>
        <div className="stagger-section">
          <FromIndexSection />
        </div>
        <div className="stagger-section">
          <StaggerEaseSection />
        </div>
        <div className="stagger-section">
          <GridStaggerSection />
        </div>
        <div className="stagger-section">
          <FunctionStaggerSection />
        </div>
        <div className="stagger-section">
          <RepeatYoyoSection />
        </div>
      </div>
    </div>
  );
};

