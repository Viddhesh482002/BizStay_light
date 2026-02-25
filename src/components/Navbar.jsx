import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaHotel } from 'react-icons/fa'

const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/inquiry', label: 'Inquiry' },
    { to: '/contact', label: 'Contact' },
]

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Close menu on route change
    useEffect(() => {
        setIsOpen(false)
    }, [location])

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? 'bg-white shadow-lg py-2'
                    : 'bg-transparent py-4'
                }`}
        >
            <div className="container-custom">
                <nav className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className={`p-2 rounded-lg transition-colors duration-300 ${scrolled ? 'bg-primary' : 'bg-white/20'
                            }`}>
                            <FaHotel className={`text-xl ${scrolled ? 'text-white' : 'text-white'}`} />
                        </div>
                        <span className={`text-xl font-bold transition-colors duration-300 font-serif ${scrolled ? 'text-primary' : 'text-white'
                            }`}>
                            Biz<span className="text-accent">Stay</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.to === '/'}
                                className={({ isActive }) =>
                                    `px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${isActive
                                        ? 'bg-accent text-white'
                                        : scrolled
                                            ? 'text-gray-700 hover:text-primary hover:bg-primary-50'
                                            : 'text-white/90 hover:text-white hover:bg-white/10'
                                    }`
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                        <Link
                            to="/inquiry"
                            className="ml-4 btn-primary text-sm px-5 py-2.5"
                        >
                            Book Now
                        </Link>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        id="navbar-mobile-toggle"
                        onClick={() => setIsOpen(!isOpen)}
                        className={`md:hidden p-2 rounded-lg transition-all duration-200 ${scrolled ? 'text-primary hover:bg-gray-100' : 'text-white hover:bg-white/10'
                            }`}
                        aria-label="Toggle navigation menu"
                    >
                        {isOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
                    </button>
                </nav>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden bg-white shadow-xl overflow-hidden"
                    >
                        <div className="container-custom py-4 flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.to}
                                    to={link.to}
                                    end={link.to === '/'}
                                    className={({ isActive }) =>
                                        `px-4 py-3 rounded-lg font-medium transition-all duration-200 ${isActive
                                            ? 'bg-primary text-white'
                                            : 'text-gray-700 hover:bg-primary-50 hover:text-primary'
                                        }`
                                    }
                                >
                                    {link.label}
                                </NavLink>
                            ))}
                            <Link
                                to="/inquiry"
                                className="mt-2 btn-primary text-center"
                            >
                                Book Now
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}

export default Navbar
