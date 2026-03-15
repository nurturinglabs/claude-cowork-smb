import SlideLayout from "../components/SlideLayout";
import BusinessCard from "../components/BusinessCard";

const accent = "#DA7756";
const useCases = [
  {
    number: "01",
    roleEN: "Menu Optimizer",
    roleKN: "ಮೆನು ಆಪ್ಟಿಮೈಜರ್",
    inputValue: "Zomato/Swiggy order report",
    inputValueKN: "Zomato/Swiggy ಆರ್ಡರ್ ರಿಪೋರ್ಟ್",
    outputValue: "Drop items with low reorder rate",
    outputValueKN: "ಕಡಿಮೆ ಮರು-ಆರ್ಡರ್ ಐಟಂಗಳನ್ನು ತೆಗೆಯಿರಿ",
  },
  {
    number: "02",
    roleEN: "Rating Analyst",
    roleKN: "ರೇಟಿಂಗ್ ವಿಶ್ಲೇಷಕ",
    inputValue: "Customer ratings + comments",
    inputValueKN: "ಗ್ರಾಹಕ ರೇಟಿಂಗ್ + ಕಾಮೆಂಟ್‌ಗಳು",
    outputValue: "Root cause + fix plan",
    outputValueKN: "ಮೂಲ ಕಾರಣ + ಪರಿಹಾರ ಯೋಜನೆ",
  },
  {
    number: "03",
    roleEN: "Platform Comparison",
    roleKN: "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ತುಲನೆ",
    inputValue: "Zomato vs Swiggy invoices",
    inputValueKN: "Zomato vs Swiggy ಇನ್‌ವಾಯ್ಸ್‌ಗಳು",
    outputValue: "Net margin comparison table",
    outputValueKN: "ನಿವ್ವಳ ಲಾಭ ತುಲನೆ ಕೋಷ್ಟಕ",
  },
  {
    number: "04",
    roleEN: "Expense Tracker",
    roleKN: "ಖರ್ಚು ಟ್ರ್ಯಾಕರ್",
    inputValue: "Raw material receipt photos",
    inputValueKN: "ಕಚ್ಚಾ ವಸ್ತು ರಶೀದಿ ಫೋಟೋಗಳು",
    outputValue: "Monthly cost sheet Excel",
    outputValueKN: "ಮಾಸಿಕ ವೆಚ್ಚ ಶೀಟ್ Excel",
  },
];

export default function Slide06CloudKitchen({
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
          Cloud Kitchen
        </h2>
        <span className="font-kannada text-xl text-white/60">
          ಕ್ಲೌಡ್ ಕಿಚನ್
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
