import SlideLayout from "../components/SlideLayout";
import BusinessCard from "../components/BusinessCard";

const accent = "#e85d10";
const useCases = [
  {
    number: "01",
    roleEN: "Product Label",
    roleKN: "ಉತ್ಪನ್ನ ಲೇಬಲ್",
    inputValue: "Masala name + ingredient list",
    inputValueKN: "ಮಸಾಲೆ ಹೆಸರು + ಪದಾರ್ಥ ಪಟ್ಟಿ",
    outputValue: "Attractive packaging copy",
    outputValueKN: "ಆಕರ್ಷಕ ಪ್ಯಾಕೇಜಿಂಗ್ ಕಾಪಿ",
  },
  {
    number: "02",
    roleEN: "WhatsApp Catalog",
    roleKN: "WhatsApp ಕ್ಯಾಟಲಾಗ್",
    inputValue: "Masala photo folder",
    inputValueKN: "ಮಸಾಲೆ ಫೋಟೋ ಫೋಲ್ಡರ್",
    outputValue: "Catalog with price + description",
    outputValueKN: "ಬೆಲೆ + ವಿವರಣೆ ಸಹಿತ ಕ್ಯಾಟಲಾಗ್",
  },
  {
    number: "03",
    roleEN: "Order Tracker",
    roleKN: "ಆರ್ಡರ್ ಟ್ರ್ಯಾಕರ್",
    inputValue: "WhatsApp order message screenshots",
    inputValueKN: "WhatsApp ಆರ್ಡರ್ ಸಂದೇಶ ಸ್ಕ್ರೀನ್‌ಶಾಟ್",
    outputValue: "Excel order sheet + pending list",
    outputValueKN: "Excel ಆರ್ಡರ್ ಶೀಟ್ + ಬಾಕಿ ಪಟ್ಟಿ",
  },
  {
    number: "04",
    roleEN: "Review Reply",
    roleKN: "ಗ್ರಾಹಕ ರಿವ್ಯೂ ಉತ್ತರ",
    inputValue: "Google/Insta review list",
    inputValueKN: "Google/Insta ರಿವ್ಯೂ ಪಟ್ಟಿ",
    outputValue: "Kannada reply per review",
    outputValueKN: "ಪ್ರತಿ ರಿವ್ಯೂಗೆ ಕನ್ನಡ ಉತ್ತರ",
  },
];

export default function Slide10Masala({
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
        style={{ backgroundColor: "#2a1208" }}
      >
        <h2 className="font-syne font-extrabold text-3xl text-white">
          Homemade Masala Business
        </h2>
        <span className="font-kannada text-xl text-white/60">
          ಮನೆ ಮಸಾಲೆ ಬಿಸಿನೆಸ್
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
