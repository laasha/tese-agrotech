import React, { useState, useMemo, ReactNode, useRef } from 'react';
import type { Consultation, AiAdvice, UserInputSummary, ToastContextType } from '../types';
import AlertTriangleIcon from './icons/AlertTriangleIcon';
import BrainCircuitIcon from './icons/BrainCircuitIcon';
import ClipboardListIcon from './icons/ClipboardListIcon';
import MapPinIcon from './icons/MapPinIcon';
import SparklesIcon from './icons/SparklesIcon';
import ThermometerIcon from './icons/ThermometerIcon';
import ClockRewindIcon from './icons/ClockRewindIcon';
import TargetIcon from './icons/TargetIcon';
import FileTextIcon from './icons/FileTextIcon';
import Accordion, { AccordionItem } from './Accordion';
import InfoIcon from './icons/InfoIcon';
import ShieldCheckIcon from './icons/ShieldCheckIcon';
import ZapIcon from './icons/ZapIcon';
import GitCompareArrowsIcon from './icons/GitCompareArrowsIcon';
import TeseIcon from './icons/TeseIcon';
import XIcon from './icons/XIcon';
import PencilIcon from './icons/PencilIcon';
import CopyIcon from './icons/CopyIcon';


declare const jspdf: any;
declare const html2canvas: any;

// --- Helper Components for Report Display ---

const CalendarWeekIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18M-4.5 15h21" /></svg>
);
const SunIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>
);

const UserInputSummaryCard: React.FC<{ summary: UserInputSummary }> = ({ summary }) => {
    const summaryItems = [
        { icon: <SparklesIcon className="w-5 h-5" />, label: 'მცენარე', value: summary.crop },
        { icon: <MapPinIcon className="w-5 h-5" />, label: 'ლოკაცია', value: summary.location },
        { icon: <ThermometerIcon className="w-5 h-5" />, label: 'ამინდი', value: summary.weather_summary },
        { icon: <ClockRewindIcon className="w-5 h-5" />, label: 'გამოვლენის დრო', value: summary.symptom_onset },
        { icon: <TargetIcon className="w-5 h-5" />, label: 'არეალი', value: summary.affected_area },
    ];

    return (
        <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-700">
            <h3 className="font-bold text-lg text-gray-800 dark:text-gray-200 mb-3">თქვენი მონაცემები</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {summaryItems.filter(item => item.value).map(item => (
                    <div key={item.label} className="flex items-center gap-2">
                        <div className="flex-shrink-0 text-gray-500 dark:text-gray-400">{item.icon}</div>
                        <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{item.label}</p>
                            <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{item.value}</p>
                        </div>
                    </div>
                ))}
            </div>
            {summary.additional_notes && (
                <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-600">
                    <div className="flex items-start gap-3">
                         <FileTextIcon className="w-5 h-5 text-gray-500 dark:text-gray-400 flex-shrink-0 mt-0.5" />
                         <div>
                            <h4 className="font-semibold text-sm text-gray-800 dark:text-gray-200">თქვენი კომენტარი:</h4>
                            <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{summary.additional_notes}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const SeverityScoreGauge: React.FC<{ score: number }> = ({ score }) => {
    const percentage = score * 10;
    const color = useMemo(() => {
        if (score >= 8) return 'text-red-500';
        if (score >= 5) return 'text-yellow-500';
        return 'text-[#3BAE4A]';
    }, [score]);
    const strokeDashoffset = 283 - (283 * (percentage / 100)); // Circumference of circle with r=45 is ~283

    return (
       <div className="relative w-40 h-24 mx-auto">
            <svg viewBox="0 0 100 57" className="w-full h-full transform -rotate-180">
                <path d="M 5 50 A 45 45 0 0 1 95 50" fill="none" stroke="currentColor" className="text-gray-200 dark:text-gray-700" strokeWidth="10" />
                <path d="M 5 50 A 45 45 0 0 1 95 50" fill="none" stroke="currentColor" className={`${color} transition-all duration-1000 ease-out`} strokeWidth="10" strokeLinecap="round" strokeDasharray="283" strokeDashoffset={strokeDashoffset} />
            </svg>
            <div className="absolute inset-x-0 bottom-0 text-center">
                <span className={`text-3xl font-bold ${color}`}>{score}</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">/10</span>
                <p className="text-xs font-bold uppercase text-gray-500 dark:text-gray-400 tracking-wider">სიმძიმე</p>
            </div>
       </div>
    );
};

// --- Main Modal Component ---
interface ReportModalProps {
    consultation: Consultation;
    onClose: () => void;
    onEdit: (consultation: Consultation) => void;
    addToast: ToastContextType['addToast'];
}

const ReportModal: React.FC<ReportModalProps> = ({ consultation, onClose, onEdit, addToast }) => {
    const reportContentRef = useRef<HTMLDivElement>(null);
    const { advice } = consultation;
    const { user_inputs, severity_score, confidence_score, probable_causes, differential_diagnosis, actions, prevention_and_safety, economic_impact, disclaimer } = advice;

    const handleCopyText = () => {
        if (reportContentRef.current) {
            const textToCopy = reportContentRef.current.innerText;
            navigator.clipboard.writeText(textToCopy)
                .then(() => addToast('ანგარიში დაკოპირებულია', 'success'))
                .catch(err => addToast('კოპირება ვერ მოხერხდა', 'error'));
        }
    };
    
    const handleDownloadPdf = async () => {
        if (reportContentRef.current) {
            addToast('PDF ფაილის გენერაცია მიმდინარეობს...', 'info');
            try {
                const { jsPDF } = jspdf;
                const canvas = await html2canvas(reportContentRef.current, {
                    scale: 2,
                    useCORS: true,
                    backgroundColor: '#ffffff'
                });
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF({
                    orientation: 'p',
                    unit: 'px',
                    format: [canvas.width, canvas.height]
                });
                pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
                pdf.save(`Tese_Report_${consultation.id}.pdf`);
            } catch (error) {
                console.error("Error generating PDF:", error);
                addToast('PDF ფაილის გენერაციისას მოხდა შეცდომა.', 'error');
            }
        }
    };
    
    const handleDownloadCsv = () => {
        try {
            const rows = [
                ['პარამეტრი', 'მნიშვნელობა'],
                ['თარიღი', new Date(consultation.date).toLocaleDateString('ka-GE')],
                ['მცენარე', user_inputs.crop || ''],
                ['ლოკაცია', user_inputs.location || ''],
                ['სიმძიმის ქულა', `${severity_score}/10`],
                ['AI დარწმუნების ქულა', `${confidence_score}%`],
                ['მოკლე აღწერა', `"${(advice.short_description || '').replace(/"/g, '""')}"`],
                ['ეკონომიკური გავლენა', `"${(economic_impact || '').replace(/"/g, '""')}"`],
            ];

            const csvContent = "\uFEFF" + rows.map(e => e.join(",")).join("\n");
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.setAttribute("href", url);
            link.setAttribute("download", `Tese_Report_${consultation.id}.csv`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            addToast('CSV ფაილი ჩამოიტვირთა', 'success');
        } catch (err) {
            console.error("Error generating CSV:", err);
            addToast('CSV ფაილის ექსპორტისას მოხდა შეცდომა', 'error');
        }
    };
    
    const ActionCard: React.FC<{ title: string, icon: ReactNode, data: string[] }> = ({ title, icon, data }) => (
        <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <h4 className="flex items-center gap-2 font-bold text-gray-900 dark:text-white mb-2">
                {icon}
                <span>{title}</span>
            </h4>
            <ul className="list-disc list-outside pl-5 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                {data.map((action, i) => <li key={i} dangerouslySetInnerHTML={{ __html: action.replace(/\[(ორგანული|ქიმიური|უპირველესად:)\]/g, '<strong class="text-[#2f8a3b] dark:text-[#65c372]">[$1]</strong>') }} />)}
            </ul>
        </div>
    );

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-view-enter" onClick={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                {/* Modal Header */}
                <div className="p-4 flex justify-between items-center border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                        <TeseIcon className="w-7 h-7"/>
                        დეტალური ანგარიში
                    </h2>
                    <div className="flex items-center gap-1 sm:gap-2">
                        <button 
                            onClick={() => onEdit(consultation)}
                            className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-300 transition-colors cursor-pointer"
                            title="რედაქტირება" aria-label="რედაქტირება">
                            <PencilIcon className="w-5 h-5"/>
                        </button>
                        <button 
                            onClick={handleDownloadPdf}
                            className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-300 transition-colors cursor-pointer"
                            title="PDF-ის გადმოწერა" aria-label="PDF-ის გადმოწერა">
                            <FileTextIcon className="w-5 h-5"/>
                        </button>
                        <button 
                            onClick={handleDownloadCsv}
                            className="px-2.5 py-1 text-xs font-bold rounded-lg text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 border border-emerald-500/30 transition-colors cursor-pointer"
                            title="CSV ექსპორტი" aria-label="CSV ექსპორტი">
                            CSV ექსპორტი
                        </button>
                        <button 
                            onClick={handleCopyText}
                            className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-300 transition-colors cursor-pointer"
                            title="ტექსტის კოპირება" aria-label="ტექსტის კოპირება">
                            <CopyIcon className="w-5 h-5"/>
                        </button>
                         <button 
                            onClick={onClose}
                            className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-300 transition-colors cursor-pointer"
                            aria-label="დახურვა">
                            <XIcon className="w-5 h-5"/>
                        </button>
                    </div>
                </div>
                
                {/* Modal Body (Scrollable) */}
                <div ref={reportContentRef} className="p-4 sm:p-6 flex-grow overflow-y-auto space-y-6">
                    <UserInputSummaryCard summary={user_inputs} />
                    
                    <div className="flex flex-col md:flex-row items-center gap-6 p-4 bg-gradient-to-br from-green-50 to-cyan-50 dark:from-gray-700/50 dark:to-cyan-900/50 rounded-xl border border-gray-200 dark:border-gray-700">
                        <div className="flex-shrink-0 w-full md:w-40">
                           <SeverityScoreGauge score={severity_score} />
                        </div>
                        <div className="flex-grow text-center md:text-left">
                            <p className="font-bold text-xl text-gray-900 dark:text-white">{advice.short_description}</p>
                            <div className="mt-2 inline-flex items-center gap-2 bg-gray-200/50 dark:bg-gray-600/50 px-2 py-1 rounded-full">
                                <BrainCircuitIcon className="w-4 h-4 text-gray-600 dark:text-gray-300"/>
                                <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">AI-ს დარწმუნების ქულა: {confidence_score}%</span>
                            </div>
                        </div>
                    </div>

                    <Accordion>
                         <AccordionItem title="სავარაუდო მიზეზები და ანალიზი" icon={<BrainCircuitIcon className="w-6 h-6"/>} defaultOpen={true}>
                             <div className="space-y-4">
                                 {probable_causes.map((cause, index) => (
                                    <div key={index} className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-700">
                                        <div className="flex justify-between items-start gap-2">
                                            <h4 className="font-bold text-base text-gray-800 dark:text-gray-200">{cause.cause}</h4>
                                            <span className="text-xs font-bold uppercase text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/50 px-2 py-1 rounded-full flex-shrink-0">{cause.likelihood}</span>
                                        </div>
                                        <div className="space-y-2 text-sm mt-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                                            <p className="text-gray-700 dark:text-gray-300"><strong className="text-gray-900 dark:text-gray-100">ანალიზი:</strong> {cause.reasoning}</p>
                                            <p className="text-gray-700 dark:text-gray-300"><strong className="text-gray-900 dark:text-gray-100">გადაჭრა:</strong> {cause.solution_hint}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </AccordionItem>
                        
                        <AccordionItem title="სამოქმედო გეგმა" icon={<ClipboardListIcon className="w-6 h-6"/>} defaultOpen={true}>
                            <div className="space-y-4">
                                <ActionCard title="დაუყოვნებლივ" data={actions.now} icon={<ZapIcon className="w-5 h-5 text-red-500"/>} />
                                <ActionCard title="1 კვირის განმავლობაში" data={actions.one_week} icon={<CalendarWeekIcon className="w-5 h-5 text-yellow-600"/>} />
                                <ActionCard title="სეზონის განმავლობაში" data={actions.season} icon={<SunIcon className="w-5 h-5 text-blue-500"/>} />
                            </div>
                        </AccordionItem>

                        <AccordionItem title="დიფერენციალური დიაგნოზი" icon={<GitCompareArrowsIcon className="w-6 h-6"/>}>
                            <div className="space-y-3">
                                {differential_diagnosis.map((diag, index) => (
                                    <div key={index} className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                        <h4 className="font-bold text-gray-800 dark:text-gray-200">{diag.cause}</h4>
                                        <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{diag.reasoning}</p>
                                    </div>
                                ))}
                            </div>
                        </AccordionItem>

                         <AccordionItem title="პრევენცია და უსაფრთხოება" icon={<ShieldCheckIcon className="w-6 h-6"/>}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                 <div>
                                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">პრევენციული ზომები</h4>
                                    <ul className="list-disc list-outside pl-5 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                                        {prevention_and_safety.prevention.map((tip, i) => <li key={i}>{tip}</li>)}
                                    </ul>
                                </div>
                                 <div>
                                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">უსაფრთხოების წესები</h4>
                                    <ul className="list-disc list-outside pl-5 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                                        {prevention_and_safety.safety.map((tip, i) => <li key={i}>{tip}</li>)}
                                    </ul>
                                </div>
                            </div>
                        </AccordionItem>
                        <AccordionItem title="ეკონომიკური გავლენის ანალიზი" icon={<InfoIcon className="w-6 h-6"/>}>
                             <p className="text-gray-700 dark:text-gray-300 text-sm">{economic_impact}</p>
                        </AccordionItem>
                    </Accordion>
                    
                    <div className="flex items-start gap-3 p-4 bg-yellow-50 dark:bg-yellow-900/40 rounded-lg border border-yellow-200 dark:border-yellow-700/80">
                        <AlertTriangleIcon className="w-6 h-6 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                        <div>
                            <h4 className="font-bold text-yellow-800 dark:text-yellow-200">დისქლეიმერი</h4>
                            <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">{disclaimer}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReportModal;