import SlideLayout from "../components/SlideLayout";
import BilingualTitle from "../components/BilingualTitle";
import { FolderOpen, MessageSquare, FileCheck, ArrowRight } from "lucide-react";

const bullets = [
  {
    icon: FolderOpen,
    text: "Drop a folder of your files",
    textKN: "ನಿಮ್ಮ ಫೈಲ್‌ಗಳ ಫೋಲ್ಡರ್ ಹಾಕಿ",
  },
  {
    icon: MessageSquare,
    text: "Tell it what you want in plain English (or Kannada)",
    textKN: "ನಿಮಗೆ ಏನು ಬೇಕು ಎಂದು ಸರಳ ಭಾಷೆಯಲ್ಲಿ ಹೇಳಿ",
  },
  {
    icon: FileCheck,
    text: "Come back to finished work",
    textKN: "ಮುಗಿದ ಕೆಲಸಕ್ಕೆ ಹಿಂತಿರುಗಿ",
  },
];

export default function Slide03WhatIs({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <SlideLayout currentSlide={current} totalSlides={total}>
      <div className="grid grid-cols-2 gap-16 items-center">
        <div>
          <BilingualTitle en="Meet Claude Cowork" kn="Claude Cowork ಎಂದರೇನು?" />
          <div className="space-y-5">
            {bullets.map((b, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 mt-1">
                  <b.icon size={20} className="text-accent" />
                </div>
                <div>
                  <span className="font-dm text-lg text-primary">{b.text}</span>
                  <p className="font-kannada text-sm text-secondary">{b.textKN}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 bg-surface rounded-xl p-5 border border-border">
            <p className="font-dm text-base text-accent font-medium">
              No coding. No training. No tech skills needed.
            </p>
            <p className="font-kannada text-sm text-accent/70 mt-1">
              ಕೋಡಿಂಗ್ ಬೇಡ. ತರಬೇತಿ ಬೇಡ. ತಾಂತ್ರಿಕ ಕೌಶಲ್ಯ ಬೇಡ.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="bg-surface rounded-xl p-8 border border-border w-full text-center">
            <FolderOpen size={40} className="text-secondary mx-auto" />
            <p className="font-dm text-sm text-secondary mt-3">Your Files</p>
            <p className="font-kannada text-xs text-secondary/70">ನಿಮ್ಮ ಫೈಲ್‌ಗಳು</p>
          </div>
          <ArrowRight size={28} className="text-accent rotate-90" />
          <div className="bg-accent rounded-xl p-8 w-full text-center text-white">
            <MessageSquare size={40} className="mx-auto" />
            <p className="font-dm text-sm mt-3 font-medium">Claude Cowork</p>
          </div>
          <ArrowRight size={28} className="text-accent rotate-90" />
          <div className="bg-surface rounded-xl p-8 border border-border w-full text-center">
            <FileCheck size={40} className="text-secondary mx-auto" />
            <p className="font-dm text-sm text-secondary mt-3">Finished Output</p>
            <p className="font-kannada text-xs text-secondary/70">ಮುಗಿದ ಔಟ್‌ಪುಟ್</p>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
