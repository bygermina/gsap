import { DurationDemo } from "../demos/DurationDemo";
import { RepeatDemo } from "../demos/RepeatDemo";
import { YoyoDemo } from "../demos/YoyoDemo";
import { DelayDemo } from "../demos/DelayDemo";

export const SpecialPropertiesSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Special Properties</h2>
      <div style={{ display: "grid", gap: 24 }}>
        <DurationDemo />
        <RepeatDemo />
        <YoyoDemo />
        <DelayDemo />
      </div>
    </section>
  );
};

