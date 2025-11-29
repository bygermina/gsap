import { StaggerExample } from "../demos/StaggerExample";

export const SimpleStaggerSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Простая конфигурация</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Базовое использование stagger - просто укажите задержку между элементами
      </p>
      <div style={{ display: "grid", gap: 24 }}>
        <StaggerExample
          title="stagger: 0.1"
          description="0.1 секунды между началом каждой анимации"
          staggerConfig={0.1}
          color="#3b82f6"
        />
        <StaggerExample
          title="stagger: -0.1"
          description="Отрицательное значение - анимация начинается с последнего элемента"
          staggerConfig={-0.1}
          color="#10b981"
        />
        <StaggerExample
          title="stagger: 0.2"
          description="Большая задержка между элементами"
          staggerConfig={0.2}
          color="#f59e0b"
        />
      </div>
    </section>
  );
};

