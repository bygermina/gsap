import { useLayoutEffect, useRef } from "react";

interface AnimationDemoProps {
  title: string;
  description: string;
  onAnimate?: (element: HTMLElement) => void;
  onReset?: (element: HTMLElement) => void;
  onAnimateMultiple?: () => void;
  onResetMultiple?: () => void;
  boxStyle?: React.CSSProperties;
  containerStyle?: React.CSSProperties;
  buttonText?: string;
  children?: React.ReactNode;
}

export const AnimationDemo = ({
  title,
  description,
  onAnimate,
  onReset,
  onAnimateMultiple,
  onResetMultiple,
  boxStyle,
  containerStyle,
  buttonText = "Запустить",
  children
}: AnimationDemoProps) => {
  const elementRef = useRef<HTMLDivElement>(null);

  const handleAnimate = () => {
    if (onAnimateMultiple) {
      onAnimateMultiple();
      return;
    }

    if (elementRef.current && onAnimate && onReset) {
      onReset(elementRef.current);
      onAnimate(elementRef.current);
    }
  };

  useLayoutEffect(() => {
    if (onResetMultiple) {
      onResetMultiple();
      return;
    }

    if (elementRef.current && onReset) {
      onReset(elementRef.current);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const buttonStyle: React.CSSProperties = {
    padding: "8px 16px",
    fontSize: 14,
    fontWeight: 600,
    borderRadius: 6,
    border: "none",
    background: "#3b82f6",
    color: "white",
    cursor: "pointer",
    transition: "background 0.2s"
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        {title && <h3 style={{ fontSize: 18, margin: 0, color: "#374151" }}>{title}</h3>}
        {!title && <div />}
        <button onClick={handleAnimate} style={buttonStyle}>
          {buttonText}
        </button>
      </div>
      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 12 }}>{description}</p>
      {children ? (
        containerStyle ? (
          <div style={containerStyle}>{children}</div>
        ) : (
          children
        )
      ) : containerStyle ? (
        <div style={containerStyle}>
          <div ref={elementRef} style={boxStyle} />
        </div>
      ) : (
        <div ref={elementRef} style={boxStyle} />
      )}
    </div>
  );
};

