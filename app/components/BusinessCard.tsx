interface BusinessCardProps {
  number: string;
  roleEN: string;
  roleKN: string;
  inputLabel: string;
  inputValue: string;
  inputValueKN?: string;
  outputValue: string;
  outputValueKN?: string;
  accentColor: string;
}

export default function BusinessCard({
  number,
  roleEN,
  roleKN,
  inputLabel,
  inputValue,
  inputValueKN,
  outputValue,
  outputValueKN,
  accentColor,
}: BusinessCardProps) {
  return (
    <div className="bg-surface rounded-xl p-6 border border-border">
      <span className="text-4xl font-syne font-extrabold text-border/80">
        {number}
      </span>
      <h3 className="font-syne font-bold text-lg text-primary mt-2">{roleEN}</h3>
      <p className="font-kannada text-sm text-secondary">{roleKN}</p>

      <div className="mt-4 flex items-start gap-2">
        <span
          className="text-[11px] uppercase tracking-widest font-dm font-medium px-2 py-0.5 rounded-full text-white shrink-0 mt-0.5"
          style={{ backgroundColor: accentColor }}
        >
          {inputLabel}
        </span>
        <div>
          <span className="font-dm text-sm text-primary">{inputValue}</span>
          {inputValueKN && (
            <p className="font-kannada text-xs text-secondary/70">{inputValueKN}</p>
          )}
        </div>
      </div>

      <div className="border-t border-border my-3" />

      <div className="flex items-start gap-2">
        <span className="text-[11px] uppercase tracking-widest font-dm font-medium px-2 py-0.5 rounded-full bg-primary text-white shrink-0 mt-0.5">
          Output
        </span>
        <div>
          <span className="font-dm text-sm text-primary">{outputValue}</span>
          {outputValueKN && (
            <p className="font-kannada text-xs text-secondary/70">{outputValueKN}</p>
          )}
        </div>
      </div>
    </div>
  );
}
