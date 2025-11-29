import { TweenTypesSection } from "./sections/TweenTypesSection";
import { TransformShorthandDemo } from "./demos/TransformShorthandDemo";
import { CSSPropertiesDemo } from "./demos/CSSPropertiesDemo";
import { MultipleTargetsDemo } from "./demos/MultipleTargetsDemo";
import { SpecialPropertiesSection } from "./sections/SpecialPropertiesSection";

export const GSAPBasics = () => {
  return (
    <div style={{ padding: "40px 20px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h1 style={{ fontSize: 48, marginBottom: 16, color: "#1a1a1a" }}>GSAP Basics</h1>
        <p style={{ fontSize: 18, color: "#666" }}>
          Демонстрация основных возможностей GSAP из официальной документации
        </p>
      </div>

      <div style={{ display: "grid", gap: 32 }}>
        <TweenTypesSection />
        <TransformShorthandDemo />
        <CSSPropertiesDemo />
        <MultipleTargetsDemo />
        <SpecialPropertiesSection />
      </div>
    </div>
  );
};

