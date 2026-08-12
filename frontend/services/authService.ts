const BASE_URL = import.meta.env.VITE_API_URL ?? "";
const API_URL = `${BASE_URL}/api/auth`;

export interface LoginResponse {
    access_token: string;
    token_type: string;
}

export interface UserResponse {
    id: number;
    username: string;
    email: string;
    xp: number;
    subscription?: string;
}

export const login = async (username: string, password: string): Promise<LoginResponse> => {
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);

    const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        body: formData
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || "არასწორი მომხმარებელი ან პაროლი");
    }

    return response.json();
};

export const signup = async (username: string, email: string, password: string): Promise<UserResponse> => {
    const response = await fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || "რეგისტრაცია ვერ მოხერხდა");
    }

    return response.json();
};

export const getMe = async (token: string): Promise<UserResponse> => {
    const response = await fetch(`${API_URL}/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || "მომხმარებლის მონაცემები ვერ ჩაიტვირთა");
    }

    return response.json();
};

export const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('access_token');
    // If you have other auth related storage items, remove them here
};

