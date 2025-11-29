import { StaggerExample } from "../demos/StaggerExample";

export const FromCenterSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>from: 'center'</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Анимация начинается с центра и распространяется к краям
      </p>
      <StaggerExample
        title="from: 'center'"
        description="Анимация начинается с центра и распространяется к краям"
        staggerConfig={{ from: "center", each: 0.1 }}
        color="#14b8a6"
      />
    </section>
  );
};

