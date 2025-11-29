import { StaggerExample } from "../demos/StaggerExample";

export const FromEndSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>from: 'end'</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Анимация начинается с конца массива
      </p>
      <StaggerExample
        title="from: 'end'"
        description="Анимация начинается с конца массива"
        staggerConfig={{ from: "end", each: 0.1 }}
        color="#06b6d4"
      />
    </section>
  );
};

