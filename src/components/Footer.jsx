import { Link } from 'react-router-dom'
import { FaHotel, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    const quickLinks = [
        { to: '/', label: 'Home' },
        { to: '/about', label: 'About Us' },
        { to: '/services', label: 'Services' },
        { to: '/inquiry', label: 'Inquiry' },
        { to: '/contact', label: 'Contact' },
    ]

    const services = [
        'Business Travel Booking',
        'Bulk Room Booking',
        'Family Vacation Stays',
        'Long-Term Stays',
        'Group Travel Accommodation',
    ]

    return (
        <footer className="bg-primary-900 text-white">
            {/* Main Footer */}
            <div className="container-custom py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <div className="p-2 rounded-lg bg-accent">
                                <FaHotel className="text-xl text-white" />
                            </div>
                            <span className="text-xl font-bold font-serif">
                                Biz<span className="text-accent">Stay</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Your trusted hotel booking partner for corporate and family stays across India. From 1 room to 500+ rooms, we've got you covered.
                        </p>
                        <div className="flex gap-3">
                            {[
                                { icon: FaFacebook, href: '#', label: 'Facebook' },
                                { icon: FaInstagram, href: '#', label: 'Instagram' },
                                { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
                                { icon: FaTwitter, href: '#', label: 'Twitter' },
                            ].map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-all duration-300"
                                >
                                    <Icon className="text-sm" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-5">Quick Links</h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        className="text-gray-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2 group"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-5">Our Services</h3>
                        <ul className="space-y-3">
                            {services.map((service) => (
                                <li key={service}>
                                    <span className="text-gray-400 text-sm flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                                        {service}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-5">Contact Us</h3>
                        <ul className="space-y-4">
                            <li>
                                <a href="tel:+919999999999" className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors duration-200 group">
                                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors duration-200">
                                        <FaPhone className="text-xs" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 mb-0.5">Phone</p>
                                        <p className="text-sm">+91 99999 99999</p>
                                    </div>
                                </a>
                            </li>
                            <li>
                                <a href="mailto:info@bizstay.in" className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors duration-200 group">
                                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors duration-200">
                                        <FaEnvelope className="text-xs" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 mb-0.5">Email</p>
                                        <p className="text-sm">info@bizstay.in</p>
                                    </div>
                                </a>
                            </li>
                            <li>
                                <div className="flex items-start gap-3 text-gray-400">
                                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <FaMapMarkerAlt className="text-xs" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 mb-0.5">Address</p>
                                        <p className="text-sm">Pan India Operations</p>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="container-custom py-5 flex flex-col md:flex-row items-center justify-between gap-3">
                    <p className="text-gray-500 text-sm">
                        © {currentYear} BizStay. All rights reserved.
                    </p>
                    <p className="text-gray-600 text-xs">
                        Hotel Booking Solutions Across India
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
