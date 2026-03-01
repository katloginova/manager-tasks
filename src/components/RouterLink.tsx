import type {ReactNode, SyntheticEvent} from "react";

type RouterLinkType = {
    to: string,
    children: ReactNode
}

const RouterLink = (props: RouterLinkType) => {
    const {to, children, ...rest} = props;
    const handleClick = (e: SyntheticEvent) => {
        e.preventDefault();
        window.history.pushState({}, "", to);
        window.dispatchEvent(new CustomEvent('popstate'));
    }
    return (
        <a href={to} {...rest} onClick={handleClick}>
            {children}
        </a>
    )
}
export default RouterLink;