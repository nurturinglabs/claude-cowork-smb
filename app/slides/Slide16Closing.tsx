import SlideLayout from "../components/SlideLayout";

export default function Slide16Closing({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <SlideLayout currentSlide={current} totalSlides={total} dark>
      <div className="flex flex-col items-center justify-center text-center h-[70vh]">
        <h1 className="font-syne font-extrabold text-7xl text-white">
          The time is{" "}
          <span className="text-accent">now.</span>
        </h1>
        <p className="font-kannada text-3xl text-white/50 mt-4">
          ಸಮಯ ಈಗಲೇ ಇದೆ
        </p>
        <p className="font-dm text-xl text-white/60 mt-8 max-w-2xl">
          Your files are ready. Claude Cowork is waiting. Start today.
        </p>
        <p className="font-kannada text-lg text-white/40 mt-2">
          ನಿಮ್ಮ ಫೈಲ್‌ಗಳು ಸಿದ್ಧವಾಗಿವೆ. Claude Cowork ಕಾಯುತ್ತಿದೆ. ಇಂದೇ ಶುರು ಮಾಡಿ.
        </p>
        <p className="font-dm text-base text-accent mt-16 tracking-wide">
          claude.ai/download
        </p>
      </div>
    </SlideLayout>
  );
}
