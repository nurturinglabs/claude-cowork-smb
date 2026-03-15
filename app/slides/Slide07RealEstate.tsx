import SlideLayout from "../components/SlideLayout";
import BusinessCard from "../components/BusinessCard";

const accent = "#DA7756";
const useCases = [
  {
    number: "01",
    roleEN: "Listing Writer",
    roleKN: "ಲಿಸ್ಟಿಂಗ್ ಬರಹಗಾರ",
    inputValue: "Property photos + spec sheet",
    inputValueKN: "ಆಸ್ತಿ ಫೋಟೋಗಳು + ವಿವರ ಪಟ್ಟಿ",
    outputValue: "Premium listing description",
    outputValueKN: "ಪ್ರೀಮಿಯಂ ಲಿಸ್ಟಿಂಗ್ ವಿವರಣೆ",
  },
  {
    number: "02",
    roleEN: "Lead Follow-up",
    roleKN: "ಲೀಡ್ ಫಾಲೋ-ಅಪ್",
    inputValue: "Enquiry emails folder",
    inputValueKN: "ವಿಚಾರಣೆ ಇಮೇಲ್ ಫೋಲ್ಡರ್",
    outputValue: "Personalized reply per lead",
    outputValueKN: "ಪ್ರತಿ ಲೀಡ್‌ಗೆ ವೈಯಕ್ತಿಕ ಉತ್ತರ",
  },
  {
    number: "03",
    roleEN: "Market Report",
    roleKN: "ಮಾರುಕಟ್ಟೆ ವರದಿ",
    inputValue: "Recent sold prices CSV",
    inputValueKN: "ಇತ್ತೀಚಿನ ಮಾರಾಟ ಬೆಲೆ CSV",
    outputValue: "Area pricing insight report",
    outputValueKN: "ಪ್ರದೇಶ ಬೆಲೆ ವಿಶ್ಲೇಷಣೆ ವರದಿ",
  },
  {
    number: "04",
    roleEN: "Document Prep",
    roleKN: "ದಾಖಲೆ ತಯಾರಿ",
    inputValue: "Client detail + agreement template",
    inputValueKN: "ಗ್ರಾಹಕ ವಿವರ + ಒಪ್ಪಂದ ಟೆಂಪ್ಲೇಟ್",
    outputValue: "Filled agreement ready to sign",
    outputValueKN: "ಸಹಿಗೆ ಸಿದ್ಧವಾದ ಒಪ್ಪಂದ",
  },
];

export default function Slide07RealEstate({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <SlideLayout currentSlide={current} totalSlides={total}>
      <div
        className="rounded-xl px-8 py-4 mb-8 flex items-center justify-between"
        style={{ backgroundColor: "#191918" }}
      >
        <h2 className="font-syne font-extrabold text-3xl text-white">
          Real Estate Agency
        </h2>
        <span className="font-kannada text-xl text-white/60">
          ರಿಯಲ್ ಎಸ್ಟೇಟ್ ಏಜೆನ್ಸಿ
        </span>
      </div>
      <div className="grid grid-cols-2 gap-5">
        {useCases.map((uc) => (
          <BusinessCard
            key={uc.number}
            {...uc}
            inputLabel="Drop"
            accentColor={accent}
          />
        ))}
      </div>
    </SlideLayout>
  );
}
