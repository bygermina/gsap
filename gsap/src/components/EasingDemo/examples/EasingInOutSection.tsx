import { EasingExample } from "../demos/EasingExample";

export const EasingInOutSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>power1.inOut</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Начинается медленно и заканчивается медленно (как машина, ускоряющаяся и замедляющаяся)
      </p>
      <EasingExample
        title="power1.inOut"
        description="Начинается медленно и заканчивается медленно (как машина, ускоряющаяся и замедляющаяся)"
        ease="power1.inOut"
        color="#f59e0b"
      />
    </section>
  );
};

