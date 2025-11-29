import { EasingExample } from "../demos/EasingExample";

export const EasingOutSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>power1.out</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Начинается быстро и замедляется к концу (как катящийся мяч, медленно останавливающийся). Лучше всего подходит для UI переходов
      </p>
      <EasingExample
        title="power1.out"
        description="Начинается быстро и замедляется к концу (как катящийся мяч, медленно останавливающийся). Лучше всего подходит для UI переходов"
        ease="power1.out"
        color="#10b981"
      />
    </section>
  );
};

