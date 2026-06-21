export const createUser = async (data: RegistrationData) => {
    const response = await fetch("http://localhost:4000/register", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        const errorResponse = await response.json();

        throw new Error(errorResponse.emailError || errorResponse.passwordError || 'Network Error');
    }

    return await response.json();
};

export const login = async (data: LoginData) => {
    const response = await fetch("http://localhost:4000/login", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        throw new Error("Network Error");
    }

    return await response.json();
};


interface RegistrationData {
    name: string;
    email: string;
    password: string;
}

interface LoginData {
    email: string;
    password: string;
}

export interface RegistrationErrorResponse {
    successful: boolean;
    emailError?: string;
    passwordError?: string;
    result?: string;
}

export interface LoginResponse {
    successful: boolean;
    result: string;
    user: {
        email: string;
        name: string | null;
    };
}