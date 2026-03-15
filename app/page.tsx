"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { slides } from "./slides";

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const total = slides.length;
  const containerRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        setCurrentSlide((prev) => Math.min(prev + 1, total - 1));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        setCurrentSlide((prev) => Math.max(prev - 1, 0));
      }
    },
    [total]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    containerRef.current?.focus();
  }, []);

  const SlideComponent = slides[currentSlide];

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      className="outline-none"
      onClick={() => setCurrentSlide((prev) => Math.min(prev + 1, total - 1))}
    >
      <SlideComponent current={currentSlide + 1} total={total} />
    </div>
  );
}
