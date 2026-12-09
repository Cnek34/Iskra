import type { Variants } from 'motion/react';
import { animate, circOut, motion, useInView } from "motion/react";
import { FC, useEffect, useRef } from 'react';
import { NumbersAnimationProps } from "./type";
import { px2rem } from "@/shared/const/const";

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.4 }
    }
}

const columnVariants: Variants = {
    hidden: { y: `${px2rem(-399)}rem`},
    visible: {
        y: 0,
        transition: { duration: 0.5, ease: circOut }
    }
}

const animateCounters = (root: HTMLElement) => {
    const elements = root.querySelectorAll<HTMLElement>('[data-count-to]');

    const controls = Array.from(elements).map((el, index) => {
        const to = Number(el.dataset.countTo);

        return animate(0, to, {
            duration: 1,
            delay: index * 0.4,
            ease: circOut,
            onUpdate: (value) => {
                el.textContent = Math.round(value).toString();
            },
        });
    });

    return () => controls.forEach((c) => c.stop());
};

const viewportOptions = { once: true, amount: 0.2};

export const NumbersAnimation: FC<NumbersAnimationProps> = ({ children, className }) => {
    const isMobile = window.matchMedia('(max-width: 530px)').matches;
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, viewportOptions);

    useEffect(() => {
        if (isMobile || !inView || !ref.current) return;
        return animateCounters(ref.current);
    }, [inView, isMobile]);

    return (
        <motion.div
            ref={ref}
            className={className}
            variants={isMobile ? undefined : containerVariants}
            initial={isMobile ? false : 'hidden'}
            whileInView={isMobile ? undefined : 'visible'}
            viewport={viewportOptions}
        >
            {children}
        </motion.div>
    );
};

export const NumbersColumn: FC<NumbersAnimationProps> = ({ children, className }) => (
    <motion.div className={className} variants={columnVariants}>
        {children}
    </motion.div>
);

export const AnimatedCounter: FC<{ to: number }> = ({ to }) => {
    const isMobile = window.matchMedia('(max-width: 530px)').matches;

    return <span data-count-to={to}>{isMobile ? to : 0}</span>;
};