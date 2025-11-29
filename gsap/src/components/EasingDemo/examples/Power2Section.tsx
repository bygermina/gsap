import { EasingExample } from "../demos/EasingExample";

export const Power2Section = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>power2.out</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Более сильное ускорение, чем power1
      </p>
      <EasingExample
        title="power2.out"
        description="Более сильное ускорение, чем power1"
        ease="power2.out"
        color="#8b5cf6"
      />
    </section>
  );
};

