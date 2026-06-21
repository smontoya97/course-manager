import styles from './button.module.css';

export const Button = ({
    buttonText,
    handleClick,
    type = 'button',
    className,
    icon,
    ariaLabel,
}: ButtonProps) => (
    <button
        type={type}
        className={`${styles.button} ${className ?? ''}`.trim()}
        onClick={handleClick}
        aria-label={ariaLabel}
    >
        {icon && <img src={icon} alt="" />}
        {buttonText}
    </button>
);

interface ButtonProps {
    buttonText?: string;
    handleClick: () => void;
    type?: 'button' | 'submit' | 'reset';
    className?: string;
    icon?: string;
    ariaLabel?: string;
}