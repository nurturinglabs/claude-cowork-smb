import SlideLayout from "../components/SlideLayout";
import BilingualTitle from "../components/BilingualTitle";
import StepFlow from "../components/StepFlow";

const steps = [
  {
    number: "1",
    title: "Drop",
    titleKN: "ಹಾಕಿ",
    description: "Point Cowork at a folder on your computer",
    descriptionKN: "ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಫೋಲ್ಡರ್ ತೋರಿಸಿ",
  },
  {
    number: "2",
    title: "Tell",
    titleKN: "ಹೇಳಿ",
    description: "Describe the outcome in plain language",
    descriptionKN: "ಫಲಿತಾಂಶವನ್ನು ಸರಳ ಭಾಷೆಯಲ್ಲಿ ವಿವರಿಸಿ",
  },
  {
    number: "3",
    title: "Done",
    titleKN: "ಮುಗಿಯಿತು",
    description: "Come back to a finished file",
    descriptionKN: "ಮುಗಿದ ಫೈಲ್‌ಗೆ ಹಿಂತಿರುಗಿ",
  },
];

export default function Slide04HowItWorks({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <SlideLayout currentSlide={current} totalSlides={total}>
      <BilingualTitle
        en="How it works"
        kn="ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ"
      />
      <StepFlow steps={steps} />
    </SlideLayout>
  );
}
