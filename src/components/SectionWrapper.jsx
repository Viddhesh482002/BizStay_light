import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const SectionWrapper = ({
    children,
    className = '',
    id,
    bgColor = '',
    noPadding = false,
}) => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section
            id={id}
            ref={ref}
            className={`${noPadding ? '' : 'section-padding'} ${bgColor} ${className}`}
        >
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="container-custom"
            >
                {children}
            </motion.div>
        </section>
    )
}

export default SectionWrapper
