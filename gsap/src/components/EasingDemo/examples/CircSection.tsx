import { EasingExample } from "../demos/EasingExample";

export const CircSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>circ.out</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Circular easing - создает плавную круговую кривую
      </p>
      <EasingExample
        title="circ.out"
        description="Circular easing - создает плавную круговую кривую"
        ease="circ.out"
        color="#a855f7"
      />
    </section>
  );
};

