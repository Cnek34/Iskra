import { FC } from 'react';
import { SliderPaginationProps } from "./type";
import "./SliderPagination.scss";

const SliderPagination: FC<SliderPaginationProps> = ({ 
    className
}) => {
    return (
        <div className={`slider-pagination ${className}`} />
    )
}

export default SliderPagination;