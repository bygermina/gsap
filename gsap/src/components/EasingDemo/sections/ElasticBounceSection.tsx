import { EasingExample } from "../demos/EasingExample";

export const ElasticBounceSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Elastic и Bounce</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Эластичные и отскакивающие эффекты для более динамичных анимаций
      </p>
      <div style={{ display: "grid", gap: 24 }}>
        <EasingExample
          title="bounce.out"
          description="Элемент отскакивает в конце анимации"
          ease="bounce.out"
          color="#ef4444"
        />
        <EasingExample
          title="elastic.out"
          description="Эластичный эффект с растяжением"
          ease="elastic.out(1, 0.5)"
          color="#f97316"
        />
      </div>
    </section>
  );
};

