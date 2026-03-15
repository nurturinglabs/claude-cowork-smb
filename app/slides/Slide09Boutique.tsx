import SlideLayout from "../components/SlideLayout";
import BusinessCard from "../components/BusinessCard";

const accent = "#DA7756";
const useCases = [
  {
    number: "01",
    roleEN: "Collection Copy",
    roleKN: "ಕಲೆಕ್ಷನ್ ಕಾಪಿ",
    inputValue: "New clothing photo folder",
    inputValueKN: "ಹೊಸ ಬಟ್ಟೆ ಫೋಟೋ ಫೋಲ್ಡರ್",
    outputValue: "Instagram + WhatsApp captions",
    outputValueKN: "Instagram + WhatsApp ಕ್ಯಾಪ್ಷನ್‌ಗಳು",
  },
  {
    number: "02",
    roleEN: "Stock Analyst",
    roleKN: "ಸ್ಟಾಕ್ ವಿಶ್ಲೇಷಕ",
    inputValue: "Inventory Excel sheet",
    inputValueKN: "ಇನ್ವೆಂಟರಿ Excel ಶೀಟ್",
    outputValue: "What sold most, what's remaining",
    outputValueKN: "ಏನು ಹೆಚ್ಚು ಮಾರಾಟವಾಯಿತು, ಏನು ಉಳಿದಿದೆ",
  },
  {
    number: "03",
    roleEN: "Offer Writer",
    roleKN: "ಆಫರ್ ಬರಹಗಾರ",
    inputValue: "Sale/offer details",
    inputValueKN: "ಸೇಲ್/ಆಫರ್ ವಿವರಗಳು",
    outputValue: "30-day promo posts ready",
    outputValueKN: "30 ದಿನಗಳ ಪ್ರೋಮೋ ಪೋಸ್ಟ್‌ಗಳು ಸಿದ್ಧ",
  },
  {
    number: "04",
    roleEN: "Customer Replies",
    roleKN: "ಗ್ರಾಹಕ ಉತ್ತರ",
    inputValue: "WhatsApp question screenshots",
    inputValueKN: "WhatsApp ಪ್ರಶ್ನೆ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು",
    outputValue: "Draft reply per question",
    outputValueKN: "ಪ್ರತಿ ಪ್ರಶ್ನೆಗೆ ಡ್ರಾಫ್ಟ್ ಉತ್ತರ",
  },
];

export default function Slide09Boutique({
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
          Ladies Boutique
        </h2>
        <span className="font-kannada text-xl text-white/60">
          ಲೇಡೀಸ್ ಬೌಟೀಕ್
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
