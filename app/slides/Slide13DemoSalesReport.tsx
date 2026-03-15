import SlideLayout from "../components/SlideLayout";
import BilingualTitle from "../components/BilingualTitle";
import { ArrowRight } from "lucide-react";

const inputRows = [
  { date: "01-Mar", item: "Sambar Powder", qty: "12 packs", amount: "₹2,400" },
  { date: "03-Mar", item: "Rasam Powder", qty: "8 packs", amount: "₹1,200" },
  { date: "05-Mar", item: "Chilli Powder", qty: "20 packs", amount: "₹3,000" },
  { date: "07-Mar", item: "Sambar Powder", qty: "15 packs", amount: "₹3,000" },
  { date: "10-Mar", item: "Garam Masala", qty: "5 packs", amount: "₹1,250" },
  { date: "12-Mar", item: "Rasam Powder", qty: "10 packs", amount: "₹1,500" },
];

const outputInsights = [
  { label: "Top seller", value: "Sambar Powder (27 packs)", valueKN: "ಸಾಂಬಾರ್ ಪುಡಿ (27 ಪ್ಯಾಕ್)" },
  { label: "Best margin", value: "Garam Masala (42%)", valueKN: "ಗರಂ ಮಸಾಲ (42%)" },
  { label: "Total revenue", value: "₹12,350", valueKN: "₹12,350" },
  { label: "Recommendation", value: "Increase Garam Masala stock — highest profit per unit", valueKN: "ಗರಂ ಮಸಾಲ ಸ್ಟಾಕ್ ಹೆಚ್ಚಿಸಿ — ಅತಿ ಹೆಚ್ಚು ಲಾಭ" },
];

export default function Slide13DemoSalesReport({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <SlideLayout currentSlide={current} totalSlides={total}>
      <BilingualTitle
        en="Demo: Monthly Sales → Profit Report"
        kn="ಡೆಮೋ: ಮಾಸಿಕ ಮಾರಾಟ → ಲಾಭ ವರದಿ"
      />

      <div className="grid grid-cols-[1fr_auto_1fr] gap-4 mt-6 items-center">
        {/* Input side */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[11px] uppercase tracking-widest font-dm font-medium px-2.5 py-1 rounded-full bg-accent text-white">
              Drop
            </span>
            <span className="font-dm text-sm text-secondary">
              sales-register-march.xlsx
            </span>
          </div>
          <div className="rounded-xl border border-border overflow-hidden text-sm">
            <div className="grid grid-cols-4 bg-surface/80">
              <div className="p-2.5 font-dm font-medium text-secondary text-xs uppercase tracking-wider">Date</div>
              <div className="p-2.5 font-dm font-medium text-secondary text-xs uppercase tracking-wider">Item</div>
              <div className="p-2.5 font-dm font-medium text-secondary text-xs uppercase tracking-wider">Qty</div>
              <div className="p-2.5 font-dm font-medium text-secondary text-xs uppercase tracking-wider">Amt</div>
            </div>
            {inputRows.map((r, i) => (
              <div key={i} className="grid grid-cols-4 border-t border-border">
                <div className="p-2.5 font-dm text-xs text-secondary">{r.date}</div>
                <div className="p-2.5 font-dm text-xs text-primary">{r.item}</div>
                <div className="p-2.5 font-dm text-xs text-secondary">{r.qty}</div>
                <div className="p-2.5 font-dm text-xs text-primary">{r.amount}</div>
              </div>
            ))}
            <div className="border-t border-border p-2.5 text-center font-dm text-xs text-secondary italic">
              ... 48 more rows
            </div>
          </div>
        </div>

        {/* Arrow */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
            <ArrowRight size={20} className="text-white" />
          </div>
          <span className="font-dm text-xs text-accent font-medium">Cowork</span>
        </div>

        {/* Output side */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[11px] uppercase tracking-widest font-dm font-medium px-2.5 py-1 rounded-full bg-primary text-white">
              Output
            </span>
            <span className="font-dm text-sm text-secondary">
              profit-report-march.xlsx
            </span>
          </div>
          <div className="space-y-3">
            {outputInsights.map((item, i) => (
              <div key={i} className="bg-surface rounded-xl p-4 border border-border">
                <p className="font-dm text-[11px] uppercase tracking-widest text-secondary">
                  {item.label}
                </p>
                <p className="font-dm text-base text-primary font-medium mt-1">
                  {item.value}
                </p>
                <p className="font-kannada text-xs text-secondary/70 mt-0.5">
                  {item.valueKN}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
