import { motion } from 'framer-motion'

const Card = ({
    children,
    className = '',
    hover = true,
    padding = true,
    ...props
}) => {
    return (
        <motion.div
            whileHover={hover ? { y: -8, boxShadow: '0 20px 60px rgba(30,58,138,0.15)' } : {}}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className={`
        bg-white rounded-xl border border-gray-100 shadow-sm
        ${padding ? 'p-6 md:p-8' : ''}
        ${className}
      `}
            {...props}
        >
            {children}
        </motion.div>
    )
}

export default Card
