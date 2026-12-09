import { FC } from 'react';
import { UnderlineLinkProps } from "./type";
import "./UnderlineLink.scss";

const UnderlineLink: FC<UnderlineLinkProps> = ({ 
    href, 
    children,
    disabled=false,
    className
}) => {
    return (
        <a href={href} className={`underline-link ${disabled && 'underline-link--disabled'} ${className}`}>
            {children}
        </a>
    )
}

export default UnderlineLink;