import { FC, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { RevealSectionProps } from "./type";

const RevealSection: FC<RevealSectionProps> = ({
    children,
    duration = 0.4,
    delay = 0,
    offset = 30,
    start = 5,
    once = true,
    className,
}) => {
    const isMobile = window.matchMedia('(max-width: 530px)').matches;
    const ref = useRef<HTMLElement>(null);

    const isInView = useInView(ref, {
        once,
        amount: 0.05,
        margin: `0px 0px ${offset - start}% 0px`,
    });

    if (isMobile) {
        return <section className={className}>{children}</section>
    }

    return (
        <motion.section
            ref={ref}
            className={className}
            initial={{ opacity: 0, y: `${offset}vh` }}
            animate={
                isInView
                    ? { opacity: 1, y: "0vh" }
                    : { opacity: 0, y: `${offset}vh` }
            }
            transition={{ duration, delay, ease: "easeOut" }}
        >
            {children}
        </motion.section>
    );
};

export default RevealSection;