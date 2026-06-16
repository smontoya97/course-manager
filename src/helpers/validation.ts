export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const NAME_PATTERN = /^[A-Za-zÀ-ÿ' -]+$/;
export const PASSWORD_PATTERN = /^(?=.*[A-Za-z])(?=.*\d)[^\s]{8,32}$/;

export const isValidEmail = (value: string) => EMAIL_PATTERN.test(value.trim());

export const isValidName = (value: string) => {
    const trimmedValue = value.trim();

    return trimmedValue.length >= 2 && trimmedValue.length <= 50 && NAME_PATTERN.test(trimmedValue);
};

export const isValidPassword = (value: string) => PASSWORD_PATTERN.test(value);