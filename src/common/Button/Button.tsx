import styles from './button.module.css';

export const Button = ({ buttonText, handleClick } : ButtonProps) => (
    <button className={styles.button} onClick={handleClick}>
        {buttonText}
    </button>
);

interface ButtonProps {
    buttonText: string;
    handleClick: () => void;
}