import type {JSX, Ref, SyntheticEvent} from "react";

type FieldType = {
    id: string,
    label: string,
    value: string,
    error?: string,
    ref?: Ref<HTMLInputElement>,
    className?: string,
    type?: 'text' | 'search',
    onInput?: (e: SyntheticEvent) => void
}

const Field = (props: FieldType): JSX.Element => {
    const {
        id,
        label,
        value,
        onInput,
        ref,
        error,
        className = '',
        type = 'text'
    } = props;
    return (
        <div className={`field ${className}`}>
            <label
                className="field__label"
                htmlFor={id}
            >
                {label}
            </label>
            <input
                className={`field__input ${error ? 'is-invalid' : ''}`}
                id={id}
                placeholder=" "
                autoComplete="off"
                type={type}
                value={value}
                onInput={onInput}
                ref={ref}
            />
            {error && <span className='field__error' title={error}>{error}</span>}
        </div>
    )
}

export default Field;