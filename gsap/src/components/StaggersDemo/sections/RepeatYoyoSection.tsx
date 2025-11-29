import { StaggerExample } from "../demos/StaggerExample";

export const RepeatYoyoSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Repeat / Yoyo / Callbacks</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Repeat и Yoyo можно разместить внутри stagger объекта для независимого повторения каждого элемента
      </p>
      <div style={{ display: "grid", gap: 24 }}>
        <StaggerExample
          title="repeat: 1, yoyo: true в stagger"
          description="Каждый элемент повторяет анимацию независимо с обратным воспроизведением (repeat и yoyo внутри stagger объекта)"
          staggerConfig={{ each: 0.1, repeat: 1, yoyo: true }}
          color="#3b82f6"
        />
        <StaggerExample
          title="repeat: 2, yoyo: true"
          description="Каждый элемент повторяет анимацию 2 раза с обратным воспроизведением"
          staggerConfig={{ each: 0.1, repeat: 2, yoyo: true }}
          color="#10b981"
        />
      </div>
    </section>
  );
};

