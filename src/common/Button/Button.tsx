import styles from './button.module.css';

export const Button = ({
    buttonText,
    handleClick,
    type = 'button',
    className,
}: ButtonProps) => (
    <button
        type={type}
        className={`${styles.button} ${className ?? ''}`.trim()}
        onClick={handleClick}
    >
        {buttonText}
    </button>
);

interface ButtonProps {
    buttonText: string;
    handleClick: () => void;
    type?: 'button' | 'submit' | 'reset';
    className?: string;
}