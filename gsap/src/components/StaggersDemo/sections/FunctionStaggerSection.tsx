import { StaggerExample } from "../demos/StaggerExample";

export const FunctionStaggerSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Function-based Stagger</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Используйте функцию для кастомной логики распределения задержек. Функция получает index, target и list
      </p>
      <div style={{ display: "grid", gap: 24 }}>
        <StaggerExample
          title="Линейная функция"
          description="Простая линейная задержка: index * 0.1"
          staggerConfig={(index) => index * 0.1}
          color="#ec4899"
        />
        <StaggerExample
          title="Квадратичная функция"
          description="Квадратичная задержка для более сложного эффекта: index * index * 0.05"
          staggerConfig={(index) => index * index * 0.05}
          color="#14b8a6"
        />
        <StaggerExample
          title="Синусоидальная функция"
          description="Синусоидальная задержка для волнового эффекта: Math.sin(index) * 0.2"
          staggerConfig={(index) => Math.abs(Math.sin(index * 0.5)) * 0.2}
          color="#6366f1"
        />
      </div>
    </section>
  );
};

