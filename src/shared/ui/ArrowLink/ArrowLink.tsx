import { FC } from 'react';
import { ArrowLinkProps } from "./type";
import ArrowDrawRight from "@/assets/icons/ArrowDrawRight.svg";
import "./ArrowLink.scss";

const ArrowLink: FC<ArrowLinkProps> = ({ 
    href, 
    children, 
    className
}) => {
    return (
        <a href={href} className={`arrow-link ${className}`}>
            <span className='arrow-link__text'>{children}</span>
            <ArrowDrawRight className='arrow-link__icon' />
        </a>
    )
}

export default ArrowLink;