import { EasingExample } from "../demos/EasingExample";

export const ComparisonSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Сравнение: none vs bounce</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Сравните анимацию без easing (none) и с bounce эффектом
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
        <EasingExample
          title="none"
          description="Без easing - постоянная скорость"
          ease="none"
          color="#10b981"
        />
        <EasingExample
          title="bounce.out"
          description="С bounce эффектом - более живая анимация"
          ease="bounce.out"
          color="#8b5cf6"
        />
      </div>
    </section>
  );
};

