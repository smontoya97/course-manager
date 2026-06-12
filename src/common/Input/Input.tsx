import type { ChangeEvent } from 'react';
import styles from './input.module.css';

export const Input = ({ placeholderText, labelText, onChange, value }: InputProps) => (
    <label className={styles.label}>
        {labelText ? labelText : null}
        <input value={value} onChange={onChange} placeholder={placeholderText} className={styles.input} />
    </label>
);

interface InputProps {
    placeholderText: string;
    labelText?: string;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    value?: string;
}