import React from 'react';

interface Step {
    name: string;
    id: number;
}

interface WizardProgressProps {
    currentStep: number;
    steps: Step[];
}

const WizardProgress: React.FC<WizardProgressProps> = ({ currentStep, steps }) => (
    <nav aria-label="Progress" className="w-full">
        <ol role="list" className="flex items-center justify-between w-full relative">
            {/* Connecting Line Background */}
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/10 -z-10 -translate-y-1/2 rounded-full" />

            {/* Active Line Progress */}
            <div
                className="absolute top-1/2 left-0 h-[2px] bg-gradient-to-r from-emerald-500/50 to-emerald-400 -z-10 -translate-y-1/2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            />

            {steps.map((step) => {
                const isCompleted = currentStep > step.id;
                const isCurrent = currentStep === step.id;

                return (
                    <li key={step.name} className="relative flex flex-col items-center group flex-shrink-0">
                        <div className={`
                            w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-base md:text-lg font-bold transition-all duration-500 flex-shrink-0
                            ${isCompleted || isCurrent
                                ? 'bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.5)] scale-110'
                                : 'bg-[#0f172a] text-gray-500 border border-emerald-500/10 backdrop-blur-md'
                            }
                        `}>
                            {isCompleted ? (
                                <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                </svg>
                            ) : (
                                <span>{step.id}</span>
                            )}
                        </div>
                        <span className={`
                            absolute -bottom-10 text-[10px] md:text-xs font-bold uppercase tracking-wider transition-colors duration-300
                            ${isCurrent ? 'text-emerald-400' : 'text-emerald-100/20'}
                        `}>
                            {step.name}
                        </span>
                    </li>
                );
            })}
        </ol>
    </nav>
);

export default WizardProgress;
