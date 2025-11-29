import { EasingExample } from "../demos/EasingExample";

export const BackEasingSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Back easing</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Back easing создает эффект "отката" - элемент немного проходит за конечную точку и возвращается
      </p>
      <div style={{ display: "grid", gap: 24 }}>
        <EasingExample
          title="back.out"
          description="Элемент немного проходит за конечную точку и возвращается"
          ease="back.out(1.7)"
          color="#6366f1"
        />
        <EasingExample
          title="back.inOut"
          description="Откат в начале и в конце"
          ease="back.inOut(1.7)"
          color="#06b6d4"
        />
      </div>
    </section>
  );
};

