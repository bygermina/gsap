import { StaggerExample } from "../demos/StaggerExample";

export const StaggerEaseSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>ease в stagger</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Easing для распределения времени старта анимаций
      </p>
      <div style={{ display: "grid", gap: 24 }}>
        <StaggerExample
          title="ease: 'power2.inOut'"
          description="Использование easing для распределения времени - больше задержек в начале, меньше в конце"
          staggerConfig={{ each: 0.15, ease: "power2.inOut" }}
          color="#ef4444"
        />
      </div>
    </section>
  );
};

