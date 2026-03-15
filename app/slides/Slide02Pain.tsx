import SlideLayout from "../components/SlideLayout";
import BilingualTitle from "../components/BilingualTitle";

const pains = [
  {
    emoji: "📞",
    label: "Missed calls & bookings",
    labelKN: "ತಪ್ಪಿಸಿಕೊಂಡ ಕರೆಗಳು ಮತ್ತು ಬುಕಿಂಗ್",
    desc: "Customers call when you're busy — and they don't call back.",
    descKN: "ನೀವು ಬ್ಯುಸಿ ಇರುವಾಗ ಗ್ರಾಹಕರು ಕರೆ ಮಾಡುತ್ತಾರೆ — ಮತ್ತೆ ಕರೆ ಮಾಡುವುದಿಲ್ಲ.",
  },
  {
    emoji: "✍️",
    label: "Writing posts, replies, menus",
    labelKN: "ಪೋಸ್ಟ್, ಉತ್ತರ, ಮೆನು ಬರೆಯುವುದು",
    desc: "You know your business, but writing takes hours.",
    descKN: "ಬಿಸಿನೆಸ್ ಗೊತ್ತು, ಆದರೆ ಬರೆಯಲು ಗಂಟೆಗಟ್ಟಲೆ ಹೋಗುತ್ತದೆ.",
  },
  {
    emoji: "📊",
    label: "Chasing invoices & expenses",
    labelKN: "ಇನ್‌ವಾಯ್ಸ್ ಮತ್ತು ಖರ್ಚುಗಳ ಹಿಂದೆ ಓಡುವುದು",
    desc: "Papers pile up. Month-end is always a scramble.",
    descKN: "ಕಾಗದಪತ್ರಗಳು ಸೇರಿಕೊಳ್ಳುತ್ತವೆ. ತಿಂಗಳ ಕೊನೆ ಯಾವಾಗಲೂ ಗಡಿಬಿಡಿ.",
  },
  {
    emoji: "🧑‍💼",
    label: "Hiring & staff scheduling",
    labelKN: "ನೇಮಕಾತಿ ಮತ್ತು ಸಿಬ್ಬಂದಿ ವೇಳಾಪಟ್ಟಿ",
    desc: "Finding good people and managing shifts is exhausting.",
    descKN: "ಒಳ್ಳೆಯ ಜನರನ್ನು ಹುಡುಕುವುದು ಮತ್ತು ಶಿಫ್ಟ್ ನಿರ್ವಹಿಸುವುದು ಕಷ್ಟ.",
  },
];

export default function Slide02Pain({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <SlideLayout currentSlide={current} totalSlides={total}>
      <BilingualTitle
        en="What's eating your time every week?"
        kn="ಪ್ರತಿ ವಾರ ನಿಮ್ಮ ಸಮಯ ಎಲ್ಲಿ ಹೋಗುತ್ತದೆ?"
      />
      <div className="grid grid-cols-2 gap-6 mt-8">
        {pains.map((p, i) => (
          <div
            key={i}
            className="bg-surface rounded-xl p-8 border border-border"
          >
            <span className="text-4xl">{p.emoji}</span>
            <h3 className="font-syne font-bold text-lg text-primary mt-4">
              {p.label}
            </h3>
            <p className="font-kannada text-sm text-accent mt-1">{p.labelKN}</p>
            <p className="font-dm text-sm text-secondary mt-2">{p.desc}</p>
            <p className="font-kannada text-xs text-secondary mt-1">{p.descKN}</p>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
}
