import SlideLayout from "../components/SlideLayout";
import BilingualTitle from "../components/BilingualTitle";

const rows = [
  { role: "Social media manager", roleKN: "ಸೋಶಿಯಲ್ ಮೀಡಿಯಾ ಮ್ಯಾನೇಜರ್", old: "₹15,000/month" },
  { role: "Bookkeeper assistant", roleKN: "ಬುಕ್‌ಕೀಪರ್ ಸಹಾಯಕ", old: "₹10,000/month" },
  { role: "HR screener", roleKN: "HR ಸ್ಕ್ರೀನರ್", old: "₹8,000/month" },
  { role: "Content writer", roleKN: "ಕಂಟೆಂಟ್ ರೈಟರ್", old: "₹12,000/month" },
];

export default function Slide14Pricing({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <SlideLayout currentSlide={current} totalSlides={total}>
      <BilingualTitle
        en="What does this replace?"
        kn="ಇದು ಏನನ್ನು ಬದಲಾಯಿಸುತ್ತದೆ?"
      />
      <div className="mt-8 rounded-xl border border-border overflow-hidden">
        <div className="grid grid-cols-3 bg-surface">
          <div className="p-4 font-dm text-xs uppercase tracking-widest text-secondary border-b border-border">
            Role / ಪಾತ್ರ
          </div>
          <div className="p-4 font-dm text-xs uppercase tracking-widest text-secondary border-b border-border">
            Old Cost / ಹಳೆಯ ಬೆಲೆ
          </div>
          <div className="p-4 font-dm text-xs uppercase tracking-widest text-accent border-b border-border font-medium">
            Claude Cowork
          </div>
        </div>
        {rows.map((r, i) => (
          <div
            key={i}
            className="grid grid-cols-3 border-b border-border last:border-b-0"
          >
            <div className="p-5">
              <p className="font-dm text-base text-primary">{r.role}</p>
              <p className="font-kannada text-xs text-secondary">{r.roleKN}</p>
            </div>
            <div className="p-5 font-dm text-base text-secondary line-through">
              {r.old}
            </div>
            <div className="p-5 font-dm text-base text-accent font-medium">
              ₹1,600/month
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 bg-accent rounded-xl p-5 text-center">
        <p className="font-syne font-bold text-xl text-white">
          One subscription. All four roles. ₹1,600/month.
        </p>
        <p className="font-kannada text-sm text-white/70 mt-1">
          ಒಂದೇ ಸಬ್‌ಸ್ಕ್ರಿಪ್ಷನ್. ನಾಲ್ಕೂ ಪಾತ್ರಗಳು. ₹1,600/ತಿಂಗಳು.
        </p>
      </div>
    </SlideLayout>
  );
}
