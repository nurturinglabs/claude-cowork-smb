import { ChevronRight } from "lucide-react";

interface Step {
  number: string;
  title: string;
  titleKN?: string;
  description: string;
  descriptionKN?: string;
}

interface StepFlowProps {
  steps: Step[];
}

export default function StepFlow({ steps }: StepFlowProps) {
  return (
    <div className="flex items-stretch gap-4 mt-10">
      {steps.map((step, i) => (
        <div key={i} className="flex items-stretch flex-1">
          <div className="bg-surface rounded-xl p-8 border border-border flex-1">
            <span className="text-5xl font-syne font-extrabold text-accent">
              {step.number}
            </span>
            <h3 className="font-syne font-bold text-xl text-primary mt-4">
              {step.title}
            </h3>
            {step.titleKN && (
              <p className="font-kannada text-sm text-accent mt-0.5">
                {step.titleKN}
              </p>
            )}
            <p className="font-dm text-base text-secondary mt-2">
              {step.description}
            </p>
            {step.descriptionKN && (
              <p className="font-kannada text-sm text-secondary/70 mt-1">
                {step.descriptionKN}
              </p>
            )}
          </div>
          {i < steps.length - 1 && (
            <div className="flex items-center px-2">
              <ChevronRight size={28} className="text-accent" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
