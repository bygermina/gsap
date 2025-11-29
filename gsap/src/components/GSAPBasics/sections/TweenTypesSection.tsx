import { ToDemo } from "../demos/ToDemo";
import { FromDemo } from "../demos/FromDemo";
import { FromToDemo } from "../demos/FromToDemo";
import { SetDemo } from "../demos/SetDemo";

export const TweenTypesSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Типы твинов</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
        <ToDemo />
        <FromDemo />
        <FromToDemo />
        <SetDemo />
      </div>
    </section>
  );
};

