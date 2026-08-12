

import React, { useState } from 'react';
import TeseIcon from './icons/TeseIcon';
import WandSparklesIcon from './icons/WandSparklesIcon';
import ClipboardListIcon from './icons/ClipboardListIcon';
import XIcon from './icons/XIcon';

interface OnboardingWizardProps {
    onComplete: () => void;
}

const steps = [
    {
        icon: <TeseIcon className="w-16 h-16" />,
        title: "კეთილი იყოს თქვენი მობრძანება!",
        text: "შეავსეთ მარტივი ფორმა, ატვირთეთ ფოტო და დაამატეთ პრობლემის დეტალები, რათა ჩვენმა AI-მ ზუსტი ანალიზი ჩაატაროს."
    },
    {
        icon: <WandSparklesIcon className="w-16 h-16 text-[#3BAE4A]" />,
        title: "AI აანალიზებს მონაცემებს",
        text: "ჩვენი ხელოვნური ინტელექტი სიღრმისეულად აანალიზებს ყველა მოწოდებულ ინფორმაციას, ფოტოს ჩათვლით, რათა დასვას ზუსტი დიაგნოზი."
    },
    {
        icon: <ClipboardListIcon className="w-16 h-16 text-[#3BAE4A]" />,
        title: "მიიღეთ სამოქმედო გეგმა",
        text: "თქვენ მიიღებთ დეტალურ ანგარიშს: პრობლემის დიაგნოზს, სიმძიმის შეფასებას და ნაბიჯ-ნაბიჯ ინსტრუქციას პრობლემის მოსაგვარებლად."
    }
];

const OnboardingWizard: React.FC<OnboardingWizardProps> = ({ onComplete }) => {
    const [currentStep, setCurrentStep] = useState(0);

    const nextStep = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            onComplete();
        }
    };

    const skip = () => {
        onComplete();
    };

    const stepData = steps[currentStep];

    return (
        <div className="fixed inset-0 bg-[#020617]/90 backdrop-blur-lg flex items-center justify-center z-[100] p-4 sm:p-6 animate-fade-in" onClick={skip}>
            <div 
                className="bg-[#0f172a] border border-emerald-500/20 rounded-3xl shadow-2xl w-full max-w-md p-8 sm:p-10 text-center flex flex-col items-center relative transform transition-all animate-view-enter"
                onClick={(e) => e.stopPropagation()}
            >
                <button 
                    onClick={skip} 
                    className="absolute top-5 right-5 text-emerald-100/30 hover:text-emerald-400 p-2 rounded-full hover:bg-emerald-500/10 transition-all"
                    aria-label="დახურვა"
                >
                    <XIcon className="w-5 h-5" />
                </button>
                
                <div className="wizard-icon mb-8 p-6 bg-emerald-500/5 rounded-full ring-1 ring-emerald-500/20 shadow-inner overflow-hidden flex items-center justify-center w-28 h-28 md:w-32 md:h-32 mx-auto">
                    <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:text-emerald-400">
                        {stepData.icon}
                    </div>
                </div>
                
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-emerald-100 to-teal-100">
                    {stepData.title}
                </h2>
                <p className="text-emerald-100/60 mb-10 text-lg leading-relaxed min-h-[80px]">
                    {stepData.text}
                </p>
                
                <div className="flex justify-center gap-3 mb-10">
                    {steps.map((_, index) => (
                        <div 
                            key={index} 
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                                index === currentStep ? 'w-8 bg-emerald-500' : 'w-2 bg-emerald-500/20'
                            }`}
                        />
                    ))}
                </div>
                
                <div className="w-full flex flex-col gap-3">
                    <button 
                        onClick={nextStep}
                        className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-4 px-8 rounded-2xl text-lg shadow-lg shadow-emerald-900/20 transition-all duration-300 transform active:scale-95"
                    >
                        {currentStep === steps.length - 1 ? 'დაწყება' : 'შემდეგი'}
                    </button>
                    {currentStep < steps.length - 1 && (
                        <button 
                            onClick={skip}
                            className="text-emerald-100/30 hover:text-emerald-400 text-sm font-medium transition-colors py-2"
                        >
                            გამოტოვება
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OnboardingWizard;