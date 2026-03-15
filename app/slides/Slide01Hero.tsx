import SlideLayout from "../components/SlideLayout";

export default function Slide01Hero({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <SlideLayout currentSlide={current} totalSlides={total}>
      <div className="flex flex-col items-center justify-center text-center h-[70vh]">
        <h1 className="font-syne font-extrabold text-7xl text-primary leading-tight">
          AI for Your Business
          <span className="block h-1.5 w-48 bg-accent mx-auto mt-4 rounded-full" />
        </h1>
        <p className="font-dm text-2xl text-secondary mt-8">
          No Fluff. Just Results.
        </p>
        <p className="font-kannada text-2xl text-secondary mt-2">
          ಬರೀ ಮಾತಲ್ಲ — ಫಲಿತಾಂಶ ನೋಡಿ
        </p>
        <p className="font-dm text-sm uppercase tracking-[0.1em] text-secondary/60 mt-16">
          Claude Cowork for Small &amp; Medium Businesses
        </p>
      </div>
    </SlideLayout>
  );
}
