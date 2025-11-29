import { EasingExample } from "../demos/EasingExample";

export const Power3Section = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>power3.out</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Еще более сильное ускорение
      </p>
      <EasingExample
        title="power3.out"
        description="Еще более сильное ускорение"
        ease="power3.out"
        color="#ec4899"
      />
    </section>
  );
};

