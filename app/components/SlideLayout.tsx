"use client";

interface SlideLayoutProps {
  children: React.ReactNode;
  currentSlide: number;
  totalSlides: number;
  dark?: boolean;
}

export default function SlideLayout({
  children,
  currentSlide,
  totalSlides,
  dark = false,
}: SlideLayoutProps) {
  return (
    <div
      className={`h-screen w-screen flex items-center justify-center relative ${
        dark ? "bg-[#1a1a1a]" : "bg-background"
      }`}
    >
      <div className="w-full max-w-[1100px] px-16 py-12">{children}</div>
      <div
        className={`absolute bottom-8 right-10 font-dm text-sm tracking-wider ${
          dark ? "text-white/40" : "text-secondary"
        }`}
      >
        {String(currentSlide).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
      </div>
    </div>
  );
}
