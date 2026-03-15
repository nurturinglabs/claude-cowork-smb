import SlideLayout from "../components/SlideLayout";
import BusinessCard from "../components/BusinessCard";

const accent = "#6ab04c";
const useCases = [
  {
    number: "01",
    roleEN: "Product Descriptions",
    roleKN: "ಉತ್ಪನ್ನ ವಿವರಣೆ",
    inputValue: "Vegetable/fruit photo folder",
    inputValueKN: "ತರಕಾರಿ/ಹಣ್ಣಿನ ಫೋಟೋ ಫೋಲ್ಡರ್",
    outputValue: "WhatsApp catalog copy",
    outputValueKN: "WhatsApp ಕ್ಯಾಟಲಾಗ್ ಕಾಪಿ",
  },
  {
    number: "02",
    roleEN: "Customer Updates",
    roleKN: "ಗ್ರಾಹಕ ಅಪ್‌ಡೇಟ್",
    inputValue: "Weekly available produce list",
    inputValueKN: "ವಾರದ ಲಭ್ಯ ಉತ್ಪನ್ನ ಪಟ್ಟಿ",
    outputValue: "WhatsApp/SMS to 30 customers",
    outputValueKN: "30 ಗ್ರಾಹಕರಿಗೆ WhatsApp/SMS",
  },
  {
    number: "03",
    roleEN: "Price Tracker",
    roleKN: "ಬೆಲೆ ಟ್ರ್ಯಾಕರ್",
    inputValue: "Market price sheet",
    inputValueKN: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಪಟ್ಟಿ",
    outputValue: "Profitable pricing list",
    outputValueKN: "ಲಾಭದಾಯಕ ಬೆಲೆ ಪಟ್ಟಿ",
  },
  {
    number: "04",
    roleEN: "Sales Report",
    roleKN: "ಮಾರಾಟ ವರದಿ",
    inputValue: "Monthly sales register",
    inputValueKN: "ಮಾಸಿಕ ಮಾರಾಟ ರಿಜಿಸ್ಟರ್",
    outputValue: "Which product gave most profit",
    outputValueKN: "ಯಾವ ಉತ್ಪನ್ನ ಹೆಚ್ಚು ಲಾಭ ನೀಡಿತು",
  },
];

export default function Slide08OrganicFarm({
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
        style={{ backgroundColor: "#1a2e1a" }}
      >
        <h2 className="font-syne font-extrabold text-3xl text-white">
          Organic Farm Produce
        </h2>
        <span className="font-kannada text-xl text-white/60">
          ಸಾವಯವ ಕೃಷಿ ಉತ್ಪನ್ನ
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
