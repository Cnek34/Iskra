import { ReactNode } from "react";

export interface RevealSectionProps {
    children: ReactNode; 
    duration?: number;
    delay?: number;
    offset?: number;
    start?: number;
    once?: boolean;
    className?: string;
    innerClassName?: string;
}