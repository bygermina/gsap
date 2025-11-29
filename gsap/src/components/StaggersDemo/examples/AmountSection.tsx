import { StaggerExample } from "../demos/StaggerExample";

export const AmountSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>amount: 1</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Общее время (amount) - общее время распределяется между всеми элементами
      </p>
      <StaggerExample
        title="amount: 1"
        description="Общее время (amount) - общее время распределяется между всеми элементами"
        staggerConfig={{ amount: 1 }}
        color="#ec4899"
      />
    </section>
  );
};

