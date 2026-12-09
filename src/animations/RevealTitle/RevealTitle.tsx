import type { Variants } from 'motion/react';
import { circOut, motion} from "motion/react";
import { RevealTitleAnimationProps } from "./type";
import { FC } from 'react';

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.4, delayChildren: 0.7, }
    }
}

const rowVariants: Variants = {
    hidden: { x: "-120%"},
    visible: {
        x: 0,
        transition: { duration: 1, ease: circOut }
    }
}

const viewportOptions = { once: true, amount: 0.2};

export const RevealTitleAnimation: FC<RevealTitleAnimationProps> = ({ children, className }) => {
    return (
        <motion.div
            className={className}
            variants={containerVariants}
            initial='hidden'
            whileInView='visible'
            viewport={viewportOptions}
        >
            {children}
        </motion.div>
    );
};

export const RevealTitleRow: FC<RevealTitleAnimationProps> = ({ children, className }) => (
    <motion.div className={className} variants={rowVariants}>
        {children}
    </motion.div>
);