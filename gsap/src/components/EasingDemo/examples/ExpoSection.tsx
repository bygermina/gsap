import { EasingExample } from "../demos/EasingExample";

export const ExpoSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>expo.out</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Exponential easing - очень быстрое ускорение в начале
      </p>
      <EasingExample
        title="expo.out"
        description="Exponential easing - очень быстрое ускорение в начале"
        ease="expo.out"
        color="#f43f5e"
      />
    </section>
  );
};

