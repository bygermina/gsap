import { StaggerExample } from "../demos/StaggerExample";

export const EachSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>each: 0.1</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Задержка между каждым элементом (each) - фиксированная задержка независимо от количества элементов
      </p>
      <StaggerExample
        title="each: 0.1"
        description="Задержка между каждым элементом (each) - фиксированная задержка независимо от количества элементов"
        staggerConfig={{ each: 0.1 }}
        color="#8b5cf6"
      />
    </section>
  );
};

