import type { Consultation } from '../types';

const BASE_URL = import.meta.env.VITE_API_URL ?? "";
const API_URL = `${BASE_URL}/api/history`;

const getAuthHeaders = (): HeadersInit => {
    const token = localStorage.getItem('token');
    return token ? { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
};

export const getHistory = async (): Promise<Consultation[]> => {
    const response = await fetch(`${API_URL}/`, {
        headers: getAuthHeaders()
    });

    if (!response.ok) {
        throw new Error("Failed to fetch history");
    }

    return response.json();
};

export const deleteConsultation = async (id: string | number): Promise<{ message: string }> => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
    });

    if (!response.ok) {
        throw new Error("Failed to delete consultation");
    }

    return response.json();
};

export const submitFeedback = async (consultationId: string | number, feedback: any): Promise<{ message: string }> => {
    const response = await fetch(`${API_URL}/${consultationId}/feedback`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(feedback)
    });

    if (!response.ok) {
        throw new Error("Failed to submit feedback");
    }

    return response.json();
};
