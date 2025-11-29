import { EasingExample } from "../demos/EasingExample";

export const Power4Section = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>power4.out</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Самое сильное ускорение в серии power
      </p>
      <EasingExample
        title="power4.out"
        description="Самое сильное ускорение в серии power"
        ease="power4.out"
        color="#14b8a6"
      />
    </section>
  );
};

