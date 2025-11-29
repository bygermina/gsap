import { GridStaggerExample } from "../demos/GridStaggerExample";

export const GridStaggerSection = () => {
  return (
    <section style={{ background: "#f9fafb", padding: 24, borderRadius: 12 }}>
      <h2 style={{ fontSize: 24, marginBottom: 20, color: "#1a1a1a" }}>Grid Stagger</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
        Stagger для элементов, расположенных в сетке. GSAP может автоматически вычислять позиции элементов
      </p>
      <div style={{ display: "grid", gap: 24 }}>
        <GridStaggerExample
          title="grid: [3, 3]"
          description="Сетка 3x3 - анимация распространяется от центра"
          staggerConfig={{ grid: [3, 3], from: "center", each: 0.1 }}
          color="#3b82f6"
          rows={3}
          cols={3}
        />
        <GridStaggerExample
          title="grid: [4, 4], from: 'start'"
          description="Сетка 4x4 - анимация начинается с верхнего левого угла"
          staggerConfig={{ grid: [4, 4], from: "start", each: 0.08 }}
          color="#10b981"
          rows={4}
          cols={4}
        />
        <GridStaggerExample
          title="grid: [5, 3], axis: 'x'"
          description="Сетка 5x3 - анимация только по оси X"
          staggerConfig={{ grid: [5, 3], axis: "x", each: 0.1 }}
          color="#f59e0b"
          rows={3}
          cols={5}
        />
        <GridStaggerExample
          title="grid: [3, 5], axis: 'y'"
          description="Сетка 3x5 - анимация только по оси Y"
          staggerConfig={{ grid: [3, 5], axis: "y", each: 0.1 }}
          color="#8b5cf6"
          rows={5}
          cols={3}
        />
        <GridStaggerExample
          title="grid: 'auto'"
          description="Автоматическое определение сетки на основе позиций элементов"
          staggerConfig={{ grid: "auto", from: "center", each: 0.1 }}
          color="#ec4899"
          rows={4}
          cols={4}
        />
      </div>
    </section>
  );
};

