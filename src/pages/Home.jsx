import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
    FaBuilding, FaUsers, FaMapMarkedAlt, FaTag, FaHeadset,
    FaBriefcase, FaHome, FaArrowRight, FaCheckCircle
} from 'react-icons/fa'
import SectionWrapper from '../components/SectionWrapper'
import AnimatedCounter from '../components/AnimatedCounter'
import Button from '../components/Button'
import Card from '../components/Card'

/* ─── Hero ─────────────────────────────────────────────────── */
const Hero = () => (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80')`,
            }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/90 via-primary-700/80 to-primary-900/70" />

        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-accent"
            />
            <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.05, 0.08, 0.05] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-accent"
            />
        </div>

        {/* Content */}
        <div className="relative z-10 container-custom text-center text-white px-4">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8"
            >
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-sm font-medium text-white/90">Trusted Hotel Booking Partner Across India</span>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold font-serif leading-tight mb-6"
            >
                Corporate & Family Hotel<br />
                <span className="text-accent">Booking Across India</span><br />
                Made Simple
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-10 leading-relaxed"
            >
                BizStay provides hotel room bookings for corporate employees, business travelers, project teams, and families across India. From <strong className="text-white">1 room to 500+ rooms</strong>, we offer the best rates in trusted 3, 4 &amp; 5-star hotels.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
            >
                <Button to="/inquiry" size="lg" variant="primary">
                    Inquiry Now <FaArrowRight />
                </Button>
                <Button to="/contact" size="lg" variant="secondary">
                    Contact Us
                </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="mt-16 flex flex-wrap justify-center gap-6 md:gap-10"
            >
                {[
                    { value: '500+', label: 'Hotels' },
                    { value: '10K+', label: 'Rooms Booked' },
                    { value: '100+', label: 'Corporate Clients' },
                    { value: 'Pan India', label: 'Coverage' },
                ].map((item) => (
                    <div key={item.label} className="text-center">
                        <p className="text-2xl md:text-3xl font-bold text-accent font-serif">{item.value}</p>
                        <p className="text-sm text-white/70 mt-0.5">{item.label}</p>
                    </div>
                ))}
            </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
            <span className="text-white/50 text-xs tracking-widest">SCROLL</span>
            <div className="w-0.5 h-8 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
    </section>
)

/* ─── Why Choose BizStay ───────────────────────────────────── */
const features = [
    {
        icon: FaBuilding,
        title: 'Trusted Hotel Network',
        description: 'Partnerships with verified 3, 4 & 5-star hotels across India, ensuring quality and comfort every stay.',
    },
    {
        icon: FaUsers,
        title: 'Bulk Booking Expertise',
        description: 'Seamlessly handle bookings from 1 to 500+ rooms for teams, events, and corporate groups.',
    },
    {
        icon: FaMapMarkedAlt,
        title: 'Nationwide Coverage',
        description: 'Pan India presence across all major cities, tier-2 towns, and industrial hubs.',
    },
    {
        icon: FaTag,
        title: 'Competitive Pricing',
        description: 'Negotiated corporate rates and best-value deals that save your company significant travel costs.',
    },
    {
        icon: FaHeadset,
        title: 'Personalized Support',
        description: 'Dedicated relationship managers available 24/7 to assist with every aspect of your stay.',
    },
    {
        icon: FaCheckCircle,
        title: 'Hassle-Free Process',
        description: 'From inquiry to check-out — streamlined booking experience with zero complexity.',
    },
]

const WhyChoose = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section className="section-padding bg-gray-50">
            <div className="container-custom" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-3">Why BizStay</p>
                    <h2 className="section-title">Why Choose BizStay?</h2>
                    <p className="section-subtitle mx-auto text-gray-600">
                        We combine local expertise with nationwide reach to deliver accommodation solutions that match your exact needs.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <Card className="h-full group">
                                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-5 group-hover:bg-primary transition-colors duration-300">
                                    <feature.icon className="text-xl text-primary group-hover:text-white transition-colors duration-300" />
                                </div>
                                <h3 className="text-lg font-bold text-primary mb-3">{feature.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ─── Services Preview ─────────────────────────────────────── */
const ServicesPreview = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section className="section-padding" ref={ref}>
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-3">What We Offer</p>
                    <h2 className="section-title">Our Services</h2>
                    <p className="section-subtitle mx-auto text-gray-600">
                        Tailored accommodation solutions for every type of traveller.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Corporate Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <Card className="relative overflow-hidden h-full" padding={false}>
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                                    alt="Corporate Services"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 to-transparent" />
                                <div className="absolute bottom-4 left-6">
                                    <div className="inline-flex items-center gap-2 bg-accent rounded-lg px-3 py-1.5 mb-2">
                                        <FaBriefcase className="text-white text-sm" />
                                        <span className="text-white text-xs font-semibold">Corporate</span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 md:p-8">
                                <h3 className="text-xl font-bold text-primary mb-3 font-serif">Corporate Services</h3>
                                <p className="text-gray-600 text-sm leading-relaxed mb-5">
                                    Comprehensive accommodation solutions for business travelers, project teams, and corporate relocations. Negotiated rates with top-rated hotels across India.
                                </p>
                                <ul className="space-y-2 mb-6">
                                    {['Business Travel Booking', 'Bulk Room Booking (100–500 Rooms)', 'Conference & Event Accommodation'].map(item => (
                                        <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                                            <FaCheckCircle className="text-accent flex-shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <Button to="/services" variant="outline" size="sm">
                                    Learn More <FaArrowRight />
                                </Button>
                            </div>
                        </Card>
                    </motion.div>

                    {/* Family Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <Card className="relative overflow-hidden h-full" padding={false}>
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1611117775350-ac3950990985?w=800&q=80"
                                    alt="Family Services"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 to-transparent" />
                                <div className="absolute bottom-4 left-6">
                                    <div className="inline-flex items-center gap-2 bg-accent rounded-lg px-3 py-1.5 mb-2">
                                        <FaHome className="text-white text-sm" />
                                        <span className="text-white text-xs font-semibold">Family</span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 md:p-8">
                                <h3 className="text-xl font-bold text-primary mb-3 font-serif">Family Services</h3>
                                <p className="text-gray-600 text-sm leading-relaxed mb-5">
                                    Warm, comfortable stays for families, group tours, weddings, and festive occasions. Personalized attention to make every family trip memorable.
                                </p>
                                <ul className="space-y-2 mb-6">
                                    {['Family Vacation Booking', 'Group Travel Stay', 'Festival & Wedding Guest Accommodation'].map(item => (
                                        <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                                            <FaCheckCircle className="text-accent flex-shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <Button to="/services" variant="outline" size="sm">
                                    Learn More <FaArrowRight />
                                </Button>
                            </div>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

/* ─── Stats ────────────────────────────────────────────────── */
const stats = [
    { value: 500, suffix: '+', label: 'Partner Hotels', icon: FaBuilding },
    { value: 10000, suffix: '+', label: 'Rooms Booked', icon: FaHome },
    { value: 100, suffix: '+', label: 'Corporate Clients', icon: FaBriefcase },
    { value: 28, suffix: ' States', label: 'Pan India Coverage', icon: FaMapMarkedAlt },
]

const StatsSection = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section className="section-padding bg-primary relative overflow-hidden" ref={ref}>
            {/* Decorative shapes */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/5" />
                <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-white/5" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-white/[0.03]" />
            </div>

            <div className="container-custom relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-3">Our Impact</p>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-serif mb-4">
                        Numbers That Speak For Us
                    </h2>
                    <p className="text-white/70 max-w-xl mx-auto">
                        Delivering trusted accommodation solutions across India for corporates and families alike.
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/15 transition-colors duration-300"
                        >
                            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mx-auto mb-4">
                                <stat.icon className="text-xl text-accent" />
                            </div>
                            <p className="text-3xl md:text-4xl font-bold text-white font-serif mb-1">
                                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                            </p>
                            <p className="text-white/70 text-sm">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ─── CTA Section ──────────────────────────────────────────── */
const CTASection = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section className="section-padding" ref={ref}>
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6 }}
                    className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary via-primary-700 to-primary-900 p-10 md:p-16 text-center"
                >
                    {/* Decorative background */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-accent/20" />
                        <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-white/5" />
                    </div>

                    <div className="relative">
                        <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-4">Get Started</p>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-serif mb-5 leading-tight">
                            Ready to Book Your <br className="hidden md:block" />
                            Perfect Stay?
                        </h2>
                        <p className="text-white/75 text-lg max-w-xl mx-auto mb-10">
                            Whether it's 1 room or 500, we'll find the best hotel at the best price — anywhere in India.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button to="/inquiry" size="lg" variant="primary">
                                Send an Inquiry <FaArrowRight />
                            </Button>
                            <Button to="/contact" size="lg" variant="secondary">
                                Talk to Us
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

/* ─── Home Page ────────────────────────────────────────────── */
const Home = () => (
    <div className="page-transition">
        <Hero />
        <WhyChoose />
        <ServicesPreview />
        <StatsSection />
        <CTASection />
    </div>
)

export default Home
