import SlideLayout from "../components/SlideLayout";
import BilingualTitle from "../components/BilingualTitle";
import { Download, CreditCard, FolderOpen } from "lucide-react";

const steps = [
  {
    icon: Download,
    number: "1",
    text: "Download Claude Desktop App",
    textKN: "Claude Desktop ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    sub: "claude.ai/download",
  },
  {
    icon: CreditCard,
    number: "2",
    text: "Subscribe to Claude Pro — $20/month",
    textKN: "Claude Pro ಗೆ ಸಬ್‌ಸ್ಕ್ರೈಬ್ ಮಾಡಿ — $20/ತಿಂಗಳು",
    sub: "~₹1,600",
  },
  {
    icon: FolderOpen,
    number: "3",
    text: "Open Cowork tab → Drop your first folder → Describe your task",
    textKN: "Cowork ಟ್ಯಾಬ್ ತೆರೆಯಿರಿ → ಫೋಲ್ಡರ್ ಹಾಕಿ → ಕೆಲಸ ವಿವರಿಸಿ",
    sub: "",
  },
];

export default function Slide13GetStarted({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <SlideLayout currentSlide={current} totalSlides={total}>
      <BilingualTitle
        en="Start this week — 3 steps"
        kn="ಈ ವಾರವೇ ಶುರು ಮಾಡಿ — 3 ಹಂತಗಳು"
      />
      <div className="space-y-5 mt-8">
        {steps.map((s) => (
          <div
            key={s.number}
            className="bg-surface rounded-xl p-6 border border-border flex items-center gap-6"
          >
            <span className="text-4xl font-syne font-extrabold text-accent">
              {s.number}
            </span>
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <s.icon size={24} className="text-accent" />
            </div>
            <div>
              <p className="font-dm text-lg text-primary font-medium">
                {s.text}
              </p>
              <p className="font-kannada text-sm text-secondary mt-0.5">
                {s.textKN}
              </p>
              {s.sub && (
                <p className="font-dm text-sm text-secondary/60 mt-0.5">
                  {s.sub}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 bg-accent/10 rounded-xl p-5 border border-accent/20 text-center">
        <p className="font-dm text-lg text-accent font-medium">
          Your first useful output in under 5 minutes
        </p>
        <p className="font-kannada text-sm text-accent/70 mt-1">
          5 ನಿಮಿಷದಲ್ಲಿ ನಿಮ್ಮ ಮೊದಲ ಉಪಯುಕ್ತ ಔಟ್‌ಪುಟ್
        </p>
      </div>
    </SlideLayout>
  );
}
