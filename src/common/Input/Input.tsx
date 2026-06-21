import type { ChangeEvent } from 'react';
import styles from './input.module.css';

export const Input = ({
    placeholderText,
    labelText,
    onChange,
    value,
    type = 'text',
    autoComplete,
    invalid,
    inputMode,
}: InputProps) => (
    <label className={styles.label}>
        {labelText ? labelText : null}
        <input
            type={type}
            inputMode={inputMode}
            autoComplete={autoComplete}
            value={value}
            onChange={onChange}
            placeholder={placeholderText}
            className={`${styles.input} ${invalid ? styles.inputInvalid : ''}`}
        />
    </label>
);

interface InputProps {
    placeholderText: string;
    labelText?: string;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    value?: string;
    type?: 'text' | 'email' | 'password' | 'search';
    autoComplete?: string;
    invalid?: boolean;
    inputMode?: 'text' | 'numeric' | 'decimal' | 'tel' | 'search' | 'email' | 'url';
}