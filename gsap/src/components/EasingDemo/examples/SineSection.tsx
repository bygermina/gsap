import { EasingExample } from "../demos/EasingExample";

export const SineSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>sine.out</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Sine easing - создает синусоидальную кривую, очень плавная
      </p>
      <EasingExample
        title="sine.out"
        description="Sine easing - создает синусоидальную кривую, очень плавная"
        ease="sine.out"
        color="#0ea5e9"
      />
    </section>
  );
};

