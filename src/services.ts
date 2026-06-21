import type { Author, Course } from "./types";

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

const isPlaceholderCourse = (course: Course) =>
    course.title === 'title' &&
    course.description === 'description' &&
    course.creationDate === '9/3/2021' &&
    course.duration === 30 &&
    Array.isArray(course.authors) &&
    course.authors.length === 1;

export const getCourses = async (token?: string): Promise<Course[]> => {
    const response = await fetch('http://localhost:4000/courses/all', {
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
    });

    if (!response.ok) {
        throw new Error('Unable to fetch courses');
    }

    const data = await response.json();
    const courses = Array.isArray(data) ? data : Array.isArray(data.result) ? data.result : [];

    return courses.filter((course: Course) => !isPlaceholderCourse(course));
};

export const getAuthors = async (token?: string): Promise<Author[]> => {
    const response = await fetch('http://localhost:4000/authors/all', {
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
    });

    if (!response.ok) {
        throw new Error('Unable to fetch authors');
    }

    const data = await response.json();
    if (Array.isArray(data)) {
        return data;
    }

    if (Array.isArray(data.result)) {
        return data.result;
    }

    return [];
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