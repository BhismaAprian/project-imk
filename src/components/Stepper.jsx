import { Check } from 'lucide-react';

export function Stepper({ steps, activeStep, onStepClick }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white px-7 py-4">
      {steps.map((step, index) => {
        const done = step.number < activeStep;
        const current = step.number === activeStep;
        return (
          <div key={step.number} className="flex items-center gap-3">
            {index > 0 && (
              <div
                className={`hidden h-0.5 w-16 sm:block ${
                  step.number <= activeStep ? 'bg-[#2563EB]' : 'bg-[#E5E7EB]'
                }`}
              />
            )}
            <button
              type="button"
              onClick={() => onStepClick && onStepClick(step.number)}
              className="flex min-h-[44px] items-center gap-2.5 text-left"
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                  done
                    ? 'bg-[#008A2E] text-white'
                    : current
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-[#F3F4F6] text-[#6B7280]'
                }`}
              >
                {done ? <Check className="h-4 w-4" /> : step.number}
              </span>
              <span
                className={`text-sm ${
                  done
                    ? 'font-semibold text-[#008A2E]'
                    : current
                    ? 'font-heading font-bold text-[#2563EB]'
                    : 'font-medium text-[#6B7280]'
                }`}
              >
                {step.number}. {step.title}
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
