import SlideLayout from "../components/SlideLayout";

export default function Slide11DemoIntro({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <SlideLayout currentSlide={current} totalSlides={total} dark>
      <div className="flex flex-col items-center justify-center text-center h-[70vh]">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-3 h-3 rounded-full bg-accent animate-pulse" />
          <span className="w-3 h-3 rounded-full bg-accent animate-pulse [animation-delay:0.3s]" />
          <span className="w-3 h-3 rounded-full bg-accent animate-pulse [animation-delay:0.6s]" />
        </div>
        <h1 className="font-syne font-extrabold text-7xl text-white">
          Let&apos;s see it live
        </h1>
        <p className="font-kannada text-3xl text-white/50 mt-4">
          ನೇರವಾಗಿ ನೋಡೋಣ
        </p>
        <p className="font-dm text-xl text-white/60 mt-8">
          Real files. Real business. Real output.
        </p>
        <p className="font-kannada text-lg text-white/40 mt-2">
          ನಿಜವಾದ ಫೈಲ್‌ಗಳು. ನಿಜವಾದ ಬಿಸಿನೆಸ್. ನಿಜವಾದ ಔಟ್‌ಪುಟ್.
        </p>
      </div>
    </SlideLayout>
  );
}
