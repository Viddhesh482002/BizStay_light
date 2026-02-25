import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Button = ({
    children,
    variant = 'primary',
    to,
    href,
    onClick,
    type = 'button',
    className = '',
    size = 'md',
    ...props
}) => {
    const sizeClasses = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-sm',
        lg: 'px-8 py-4 text-base',
    }

    const variantClasses = {
        primary: 'bg-accent text-white hover:bg-accent-600 shadow-md hover:shadow-lg',
        secondary: 'border-2 border-white text-white hover:bg-white hover:text-primary',
        outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
        ghost: 'text-primary hover:bg-primary-50',
    }

    const baseClasses = `inline-flex items-center justify-center gap-2 rounded-lg font-semibold 
    transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent
    ${sizeClasses[size]} ${variantClasses[variant]} ${className}`

    const motionProps = {
        whileHover: { scale: 1.03, y: -2 },
        whileTap: { scale: 0.98, y: 0 },
        transition: { type: 'spring', stiffness: 400, damping: 17 },
    }

    if (to) {
        return (
            <motion.div {...motionProps} className="inline-block">
                <Link to={to} className={baseClasses} {...props}>{children}</Link>
            </motion.div>
        )
    }

    if (href) {
        return (
            <motion.a href={href} className={baseClasses} {...motionProps} {...props}>
                {children}
            </motion.a>
        )
    }

    return (
        <motion.button
            type={type}
            onClick={onClick}
            className={baseClasses}
            {...motionProps}
            {...props}
        >
            {children}
        </motion.button>
    )
}

export default Button
