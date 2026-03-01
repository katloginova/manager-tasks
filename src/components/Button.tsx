import type {JSX} from "react";

type ButtonType = {
    className?: string,
    onClick?: () => void,
    isDisabled?: boolean,
    type?: 'submit' | 'button',
    children: React.ReactNode,
}
const Button = (props: ButtonType): JSX.Element => {
    const {
        children,
        onClick,
        isDisabled = false,
        className = '',
        type = 'button'
    } = props;
    return (
        <button
            className={`button ${className}`}
            type={type}
            onClick={onClick}
            disabled={isDisabled}
        >
            {children}
        </button>
    )
}

export default Button;