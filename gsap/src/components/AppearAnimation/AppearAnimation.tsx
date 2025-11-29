import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

export function AppearAnimation() {
  const containerRef = useRef(null);
  const [mode, setMode] = useState<"calm" | "playful">("calm");

  useLayoutEffect(() => {
    // gsap.context создает изолированный контекст для анимаций,
    // что позволяет легко очистить все анимации при размонтировании компонента
    const ctx = gsap.context(() => {
      const isCalm = mode === "calm";

      /**
       * Создаем таймлайну GSAP - последовательность анимаций.
       * defaults задает значения по умолчанию для всех анимаций в таймлайне:
       * - duration: длительность анимации (calm - медленнее, playful - быстрее)
       * - ease: функция плавности (calm - плавная, playful - с отскоком)
       */
      const tl = gsap.timeline({
        defaults: {
          duration: isCalm ? 0.9 : 0.7,
          ease: isCalm ? "power3.out" : "back.out(1.7)"
        }
      });

      tl.from(".hero-title", {
        y: isCalm ? 40 : 60, // Начальное смещение по Y
        opacity: 0 // Начинаем с невидимого состояния
      })
        .from(
          ".hero-subtitle",
          {
            y: isCalm ? 30 : 40,
            opacity: 0
          },
          "-=0.4" // Начинается раньше, создавая эффект каскада начало за 0.4 сек до конца предыдущей анимации
        )
        .from(
          ".hero-cta",
          {
            y: isCalm ? 20 : 30,
            opacity: 0,
            scale: isCalm ? 1 : 0.7, // В playful режиме кнопка появляется с увеличением размера
            ease: isCalm ? "power3.out" : "elastic.out(1, 0.5)", // В playful - упругая анимация
            duration: isCalm ? 0.9 : 1.4 // В playful режиме дольше для эффекта упругости
          },
          "-=0.2" // Небольшое перекрытие с предыдущей анимацией
        )
        // 4. Анимация списка элементов с эффектом stagger (последовательное появление)
        .from(
          ".hero-item",
          {
            y: isCalm ? 20 : 30,
            opacity: 0,
            stagger: isCalm ? 0.12 : 0.08 // Задержка между элементами (playful - быстрее)
          },
          "-=0.3" // Начинается до окончания предыдущей анимации
        );
    }, containerRef); // Ограничиваем область поиска селекторов контейнером

    return () => ctx.revert();
  }, [mode]);

  return (
    <div
      ref={containerRef}
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          mode === "calm"
            ? "#020617"
            : "radial-gradient(circle at top, #f97316, #020617)"
      }}
    >
      <div
        style={{
          maxWidth: 640,
          padding: 32,
          borderRadius: 24,
          // Градиент фона карточки: calm - синий, playful - розово-фиолетовый
          background:
            mode === "calm"
              ? "linear-gradient(135deg, #4f46e5, #111827)"
              : "linear-gradient(135deg, #ec4899, #7c3aed)",
          color: "white",
          boxShadow: "0 20px 60px rgba(15,23,42,0.8)"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
          <h1
            className="hero-title" // Селектор для GSAP анимации
            style={{
              fontSize: 40,
              margin: 0,
              letterSpacing: "-0.04em",
              lineHeight: 1.1
            }}
          >
            GSAP + React
          </h1>

          {/* Кнопка переключения режима анимации */}
          <button
            onClick={() =>
              setMode((prev) => (prev === "calm" ? "playful" : "calm"))
            }
            style={{
              alignSelf: "flex-start",
              padding: "6px 14px",
              borderRadius: 999,
              border: "none",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              background: "rgba(15,23,42,0.9)",
              color: "#e5e7eb",
              borderWidth: 1,
              borderStyle: "solid",
              borderColor: "rgba(148,163,184,0.6)"
            }}
          >
            Режим: {mode === "calm" ? "спокойный" : "фановый"}
          </button>
        </div>

        {/* Подзаголовок с классом для GSAP анимации */}
        <p
          className="hero-subtitle" // Селектор для GSAP анимации
          style={{ margin: "16px 0 24px", opacity: 0.9 }}
        >
          Одна и та же разметка — разный характер движения. Переключай режим и
          чувствуй разницу.
        </p>

        {/* Основная кнопка CTA с классом для GSAP анимации */}
        <button
          className="hero-cta" // Селектор для GSAP анимации
          style={{
            padding: "12px 24px",
            borderRadius: 999,
            border: "none",
            fontSize: 16,
            fontWeight: 600,
            cursor: "pointer",
            background: "#22c55e",
            color: "#022c22",
            boxShadow: "0 14px 30px rgba(22,163,74,0.6)",
            marginBottom: 24
          }}
        >
          Запустить движение
        </button>

        {/* Сетка элементов списка: каждый элемент с классом hero-item для stagger анимации */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0,1fr))", // 2 колонки
            gap: 12
          }}
        >
          {/* Элементы списка: класс hero-item используется для stagger анимации */}
          <div className="hero-item">Таймлайны GSAP</div>
          <div className="hero-item">Stagger списков</div>
          <div className="hero-item">Разные easing</div>
          <div className="hero-item">Режимы движения</div>
        </div>
      </div>
    </div>
  );
}
