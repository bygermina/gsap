import { EasingExample } from "../demos/EasingExample";

export const StepsSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>steps(5)</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Steps easing - создает ступенчатую анимацию с заданным количеством шагов
      </p>
      <EasingExample
        title="steps(5)"
        description="Steps easing - создает ступенчатую анимацию с заданным количеством шагов"
        ease="steps(5)"
        color="#84cc16"
      />
    </section>
  );
};

