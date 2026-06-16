import styles from './button.module.css';

export const Button = ({ buttonText, handleClick, type = 'button' } : ButtonProps) => (
    <button type={type} className={styles.button} onClick={handleClick}>
        {buttonText}
    </button>
);

interface ButtonProps {
    buttonText: string;
    handleClick: () => void;
    type?: 'button' | 'submit' | 'reset';
}