import { EasingExample } from "../demos/EasingExample";

export const EasingInSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>power1.in</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Начинается медленно и ускоряется к концу (как падающий тяжелый объект)
      </p>
      <EasingExample
        title="power1.in"
        description="Начинается медленно и ускоряется к концу (как падающий тяжелый объект)"
        ease="power1.in"
        color="#3b82f6"
      />
    </section>
  );
};

