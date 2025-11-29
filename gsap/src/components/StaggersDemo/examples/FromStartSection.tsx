import { StaggerExample } from "../demos/StaggerExample";

export const FromStartSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>from: 'start'</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Анимация начинается с начала массива
      </p>
      <StaggerExample
        title="from: 'start'"
        description="Анимация начинается с начала массива"
        staggerConfig={{ from: "start", each: 0.1 }}
        color="#6366f1"
      />
    </section>
  );
};

