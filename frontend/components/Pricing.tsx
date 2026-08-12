import React from 'react';
import CheckIcon from './icons/CheckIcon';
import { Sparkles, Zap, ShieldCheck, Crown } from 'lucide-react';

interface PricingProps {
    onPlanSelect: (plan: 'payg_test' | 'seasonal_test' | 'expert_test') => void;
}

const plans = [
    {
        name: 'სტარტერი',
        price: '0 ₾',
        period: '/ თვე',
        description: 'იდეალურია ახალი მომხმარებლებისთვის',
        features: ['3 უფასო კონსულტაცია', 'ძირითადი AI აგრო-ანალიზი', 'ამინდის მიმდინარე ბარათი'],
        isPopular: false,
        planId: null,
        cta: 'მიმდინარე გეგმა',
        icon: Zap,
    },
    {
        name: 'ლაითი',
        price: '3 ₾',
        period: '/ თვე',
        description: 'მცირე მეურნეობებისთვის',
        features: ['10 AI კონსულტაცია', 'ისტორიის შენახვა (30 დღე)', '1 პროაქტიული გაფრთხილება'],
        isPopular: false,
        planId: 'payg_test',
        cta: 'გეგმის არჩევა',
        icon: ShieldCheck,
    },
    {
        name: 'პრო',
        price: '9 ₾',
        period: '/ თვე',
        description: 'ყველაზე მოთხოვნადი პაკეტი',
        features: ['შეუზღუდავი AI კონსულტაცია', 'სრული ისტორია + გაფრთხილებები', 'პერსონალური აგრო-რჩევები'],
        isPopular: true,
        planId: 'seasonal_test',
        cta: 'გეგმის არჩევა',
        icon: Sparkles,
    },
    {
        name: 'ექსპერტი',
        price: '19 ₾',
        period: '/ თვე',
        description: 'მსხვილი ფერმერებისა და აგრონომებისთვის',
        features: ['შეუზღუდავი + სიღრმისეული ანალიტიკა', 'Excel/CSV ექსპორტი', 'პრიორიტეტული 24/7 მხარდაჭერა'],
        isPopular: false,
        planId: 'expert_test',
        cta: 'გეგმის არჩევა',
        icon: Crown,
    },
];

const Pricing: React.FC<PricingProps> = ({ onPlanSelect }) => {
    return (
        <section className="mt-16 w-full text-center">
            <div className="max-w-xl mx-auto space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Sparkles className="w-3.5 h-3.5" /> მოქნილი ტარიფები
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white dark:text-white">
                    აირჩიეთ თქვენზე მორგებული გეგმა
                </h2>
                <p className="text-base text-slate-400 dark:text-slate-400">
                    გაიზარდეთ უფრო ეფექტურად თესე AI აგრონომთან ერთად
                </p>
            </div>
            
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto px-4 text-left">
                {plans.map((plan) => {
                    const IconComponent = plan.icon;
                    return (
                        <div
                            key={plan.name}
                            className={`relative flex flex-col rounded-3xl p-6 transition-all duration-300 backdrop-blur-xl ${
                                plan.isPopular 
                                    ? 'bg-gradient-to-b from-emerald-950/80 via-slate-900/90 to-slate-950/95 border-2 border-emerald-500/60 shadow-[0_0_40px_-5px_rgba(16,185,129,0.35)] transform hover:-translate-y-2' 
                                    : 'bg-slate-900/60 dark:bg-slate-900/60 border border-slate-800 hover:border-slate-700 hover:bg-slate-900/80 transform hover:-translate-y-1'
                            }`}
                        >
                            {plan.isPopular && (
                                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 z-10 whitespace-nowrap">
                                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 px-3.5 py-1 text-xs font-extrabold text-slate-950 shadow-lg shadow-emerald-500/30">
                                        <Sparkles className="w-3 h-3 fill-slate-950" /> პოპულარული
                                    </span>
                                </div>
                            )}

                            <div className="flex-grow space-y-4">
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <div className={`p-2.5 rounded-2xl ${plan.isPopular ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800/80 text-slate-400'}`}>
                                            <IconComponent className="w-6 h-6" />
                                        </div>
                                    </div>
                                    <p className="text-xs font-medium text-slate-400 min-h-[32px] leading-snug">
                                        {plan.description}
                                    </p>
                                </div>

                                <div>
                                    <h3 className={`text-xl font-bold ${plan.isPopular ? 'text-emerald-300' : 'text-slate-100'}`}>
                                        {plan.name}
                                    </h3>
                                    <div className="mt-2 flex items-baseline gap-x-1.5">
                                        <span className="text-4xl font-extrabold tracking-tight text-white">{plan.price}</span>
                                        <span className="text-xs font-semibold text-slate-400">{plan.period}</span>
                                    </div>
                                </div>

                                <div className="pt-2 border-t border-slate-800/80">
                                    <ul role="list" className="space-y-3 text-xs leading-5 text-slate-300">
                                        {plan.features.map((feature) => (
                                            <li key={feature} className="flex gap-x-2.5 items-start">
                                                <CheckIcon className={`h-4 w-4 flex-none mt-0.5 ${plan.isPopular ? 'text-emerald-400' : 'text-emerald-500/70'}`} aria-hidden="true" />
                                                <span className="font-normal text-slate-200">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <button
                                onClick={() => plan.planId && onPlanSelect(plan.planId as 'payg_test' | 'seasonal_test' | 'expert_test')}
                                disabled={!plan.planId}
                                className={`w-full mt-8 block rounded-2xl px-4 py-3 text-center text-sm font-bold transition-all duration-200 cursor-pointer ${
                                    plan.isPopular
                                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:brightness-110 hover:shadow-[0_0_30px_rgba(16,185,129,0.6)]'
                                        : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700/60'
                                } ${!plan.planId ? '!bg-slate-800/40 !text-slate-500 !border-slate-800 !cursor-not-allowed' : ''}`}
                            >
                                {plan.cta}
                            </button>
                        </div>
                    );
                })}
            </div>
            
            <p className="text-xs text-slate-500 mt-8">ყველა ტარიფი მოიცავს ქართულენოვან AI აგრონომიულ კონსულტაციას.</p>
        </section>
    );
};

export default Pricing;