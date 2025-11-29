import { StaggerExample } from "../demos/StaggerExample";

export const FromRandomSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>from: 'random'</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Случайный порядок анимации элементов
      </p>
      <StaggerExample
        title="from: 'random'"
        description="Случайный порядок анимации элементов"
        staggerConfig={{ from: "random", each: 0.1 }}
        color="#f97316"
      />
    </section>
  );
};

