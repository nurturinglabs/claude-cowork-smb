import SlideLayout from "../components/SlideLayout";
import BilingualTitle from "../components/BilingualTitle";

const questions = [
  { en: "Is this expensive?", kn: "ಇದು ದುಬಾರಿಯೇ?" },
  { en: "Will I lose the personal touch?", kn: "ವೈಯಕ್ತಿಕ ಸ್ಪರ್ಶ ಕಳೆದುಕೊಳ್ಳುತ್ತೇನೆಯೇ?" },
  { en: "What if I make a mistake?", kn: "ತಪ್ಪಾದರೆ ಏನು ಮಾಡುವುದು?" },
];

export default function Slide15QA({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <SlideLayout currentSlide={current} totalSlides={total}>
      <div className="flex flex-col items-center justify-center text-center h-[70vh]">
        <BilingualTitle en="Your questions" kn="ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳು" />
        <div className="flex flex-col gap-4 mt-8 w-full max-w-lg">
          {questions.map((q, i) => (
            <div
              key={i}
              className="bg-surface rounded-xl px-8 py-5 border border-border text-left"
            >
              <p className="font-dm text-lg text-secondary italic">
                &ldquo;{q.en}&rdquo;
              </p>
              <p className="font-kannada text-sm text-secondary/70 mt-1">
                &ldquo;{q.kn}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
