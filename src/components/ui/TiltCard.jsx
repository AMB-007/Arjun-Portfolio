import React, { useRef, useState, useEffect } from "react";

/**
 * Gentle pointer-only 3D tilt wrapper (max 4 degrees, disabled on touch or reduced motion).
 */
export function TiltCard({
  children,
  className = "",
  maxTilt = 4,
  ...props
}) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [disabled, setDisabled] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setDisabled(!finePointer || reduced);
  }, []);

  const handleMouseMove = (e) => {
    if (disabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -maxTilt;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * maxTilt;

    setTransform(`perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => !disabled && setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setTransform("");
      }}
      className={`transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
      style={{
        transform: isHovered && !disabled ? transform : undefined,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export default TiltCard;
