import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import type { Consultation, Feedback, FormStateData } from '../types';
import { STORAGE_KEYS } from '../constants';

interface ConsultationContextType {
    consultations: Consultation[];
    setConsultations: React.Dispatch<React.SetStateAction<Consultation[]>>;
    deleteConsultation: (id: string) => void;
    addConsultation: (consultation: Consultation) => void;
}

const ConsultationContext = createContext<ConsultationContextType | undefined>(undefined);

export const ConsultationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [consultations, setConsultations] = useState<Consultation[]>([]);

    const deleteConsultation = (id: string) => {
        setConsultations(prev => {
            const updated = prev.filter(c => c.id !== id);
            localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
            return updated;
        });
    };

    const addConsultation = (consultation: Consultation) => {
        setConsultations(prev => {
            const updated = [...prev, consultation];
            localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
            return updated;
        });
    };

    return (
        <ConsultationContext.Provider value={{ consultations, setConsultations, deleteConsultation, addConsultation }}>
            {children}
        </ConsultationContext.Provider>
    );
};

export const useConsultations = () => {
    const context = useContext(ConsultationContext);
    if (!context) throw new Error('useConsultations must be used within ConsultationProvider');
    return context;
};
