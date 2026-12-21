import { CSSProperties } from 'react';
import styles from './index.module.scss';

/**
 * Styled button supporting color, selection, and size.
 *
 * @param content Text displayed inside the button
 * @param selected Enables the "selected" style (inverted background)
 * @param color Main color of the button ('black', 'white', 'green' or 'light' = white background with black text)
 * @param size Text size (in rem)
 * @param onClick Function called on click
 *
 * @example
 * <Button
 *   selected={true}
 *   color="white"
 *   size={1.5}
 *   onClick={() => alert('Button clicked!')}
 * >
 *  Hello World
 * </Button>
 */
type ButtonProps = {
    children: React.ReactNode;
    selected?: boolean;
    color: 'black' | 'white' | 'green' | 'light';
    size?: number;
    onClick?: () => void; // Optional click handler, in case the button is used for navigation (e.g., wrapped in an <a> tag)
    className?: string; // Extra class to adjust the button locally (e.g. spacing)
}

/**
 * Reusable button component.
 */
export const Button = (props: ButtonProps) => {
    const className = `${styles.button} ${styles[props.color]} ${props.selected ? styles.selected : ''} ${props.className ?? ''}`;

    return (
        <button
            className={className}
            style={{ '--button-size': `${props.size ?? 1}rem` } as CSSProperties}
            onClick={props.onClick}
        >
            {props.children}
        </button>
    );
}