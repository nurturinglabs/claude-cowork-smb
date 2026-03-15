import SlideLayout from "../components/SlideLayout";
import BilingualTitle from "../components/BilingualTitle";
import { Monitor, FolderOpen, MessageSquare, FileText, ChevronRight } from "lucide-react";

const steps = [
  {
    icon: Monitor,
    label: "Open Cowork tab in Claude Desktop",
    labelKN: "Claude Desktop ನಲ್ಲಿ Cowork ಟ್ಯಾಬ್ ತೆರೆಯಿರಿ",
  },
  {
    icon: FolderOpen,
    label: "Drop the reviews text file into the folder",
    labelKN: "ರಿವ್ಯೂ ಫೈಲ್ ಫೋಲ್ಡರ್‌ಗೆ ಹಾಕಿ",
  },
  {
    icon: MessageSquare,
    label: '"Reply to each review, warm and professional"',
    labelKN: '"ಪ್ರತಿ ರಿವ್ಯೂಗೆ ಆತ್ಮೀಯ ಉತ್ತರ ಬರೆಯಿರಿ"',
  },
  {
    icon: FileText,
    label: "Come back to finished Word doc",
    labelKN: "ಮುಗಿದ Word ಡಾಕ್ಯುಮೆಂಟ್‌ಗೆ ಹಿಂತಿರುಗಿ",
  },
];

export default function Slide12DemoSteps({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <SlideLayout currentSlide={current} totalSlides={total}>
      <BilingualTitle
        en="Demo: Restaurant Google Reviews → Replies"
        kn="ಡೆಮೋ: ರೆಸ್ಟೋರೆಂಟ್ Google ರಿವ್ಯೂಗಳು → ಉತ್ತರಗಳು"
      />
      <div className="flex items-stretch gap-3 mt-10">
        {steps.map((step, i) => (
          <div key={i} className="flex items-stretch flex-1">
            <div className="bg-surface rounded-xl p-6 border border-border flex-1 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <step.icon size={24} className="text-accent" />
              </div>
              <span className="font-syne font-bold text-accent text-2xl mb-2">
                {i + 1}
              </span>
              <p className="font-dm text-sm text-primary">{step.label}</p>
              <p className="font-kannada text-xs text-secondary mt-1">{step.labelKN}</p>
            </div>
            {i < steps.length - 1 && (
              <div className="flex items-center px-1">
                <ChevronRight size={20} className="text-accent" />
              </div>
            )}
          </div>
        ))}
      </div>
      <p className="font-dm text-base text-accent mt-10 text-center font-medium">
        Try it yourself after this session
      </p>
      <p className="font-kannada text-sm text-accent/70 text-center mt-1">
        ಈ ಸೆಷನ್ ನಂತರ ನೀವೇ ಪ್ರಯತ್ನಿಸಿ
      </p>
    </SlideLayout>
  );
}
