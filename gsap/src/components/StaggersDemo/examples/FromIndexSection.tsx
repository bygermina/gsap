import { StaggerExample } from "../demos/StaggerExample";

export const FromIndexSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>from: 2</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Анимация начинается с элемента с индексом 2 (3-й элемент)
      </p>
      <StaggerExample
        title="from: 2"
        description="Анимация начинается с элемента с индексом 2 (3-й элемент)"
        staggerConfig={{ from: 2, each: 0.1 }}
        color="#f43f5e"
      />
    </section>
  );
};

