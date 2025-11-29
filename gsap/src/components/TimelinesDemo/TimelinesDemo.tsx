import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { SequentialTimelineSection } from "./examples/SequentialTimelineSection";
import { DelayProblemSection } from "./examples/DelayProblemSection";
import { AbsoluteTimeSection } from "./examples/AbsoluteTimeSection";
import { GapPlusSection } from "./examples/GapPlusSection";
import { GapPercentSection } from "./examples/GapPercentSection";
import { OverlapMinusSection } from "./examples/OverlapMinusSection";
import { OverlapPercentSection } from "./examples/OverlapPercentSection";
import { StartSection } from "./examples/StartSection";
import { ChallengeSection } from "./examples/ChallengeSection";
import { TimelineDefaultsSection } from "./examples/TimelineDefaultsSection";
import { TimelineRepeatSection } from "./examples/TimelineRepeatSection";
import { TimelineDelaySection } from "./examples/TimelineDelaySection";

export const TimelinesDemo = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          duration: 0.8,
          ease: "power3.out"
        }
      });

      tl.from(".timeline-title", {
        y: 40,
        opacity: 0
      })
        .from(
          ".timeline-subtitle",
          {
            y: 30,
            opacity: 0
          },
          "-=0.4"
        )
        .from(
          ".timeline-section",
          {
            y: 20,
            opacity: 0,
            stagger: 0.12
          },
          "-=0.3"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} style={{ padding: "40px 20px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h1 className="timeline-title" style={{ fontSize: 48, marginBottom: 16, color: "#1a1a1a" }}>
          GSAP Timelines
        </h1>
        <p className="timeline-subtitle" style={{ fontSize: 18, color: "#666" }}>
          Демонстрация возможностей timelines из официальной документации
        </p>
      </div>

      <div style={{ display: "grid", gap: 32 }}>
        <div className="timeline-section">
          <SequentialTimelineSection />
        </div>
        <div className="timeline-section">
          <DelayProblemSection />
        </div>
        <div className="timeline-section">
          <AbsoluteTimeSection />
        </div>
        <div className="timeline-section">
          <GapPlusSection />
        </div>
        <div className="timeline-section">
          <GapPercentSection />
        </div>
        <div className="timeline-section">
          <OverlapMinusSection />
        </div>
        <div className="timeline-section">
          <OverlapPercentSection />
        </div>
        <div className="timeline-section">
          <StartSection />
        </div>
        <div className="timeline-section">
          <ChallengeSection />
        </div>
        <div className="timeline-section">
          <TimelineDefaultsSection />
        </div>
        <div className="timeline-section">
          <TimelineRepeatSection />
        </div>
        <div className="timeline-section">
          <TimelineDelaySection />
        </div>
      </div>
    </div>
  );
};

