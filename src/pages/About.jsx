import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
    FaBriefcase, FaUsers, FaHome, FaClock, FaCalendarAlt,
    FaStar, FaCheckCircle, FaArrowRight
} from 'react-icons/fa'
import Button from '../components/Button'
import Card from '../components/Card'

const specializations = [
    { icon: FaBriefcase, title: 'Corporate Travel Stays', desc: 'Tailored stays for business executives and employees on the move.' },
    { icon: FaUsers, title: 'Bulk Bookings for Companies', desc: 'Seamless bulk accommodation for 10 to 500+ employees at a time.' },
    { icon: FaHome, title: 'Family Vacations', desc: 'Comfortable, safe, and affordable stays for families across India.' },
    { icon: FaClock, title: 'Long-Term Stays', desc: 'Monthly and extended rental accommodations with corporate rates.' },
    { icon: FaCalendarAlt, title: 'Event & Group Accommodation', desc: 'Coordinating group stays for conferences, weddings, and events.' },
    { icon: FaStar, title: '3–5 Star Properties', desc: 'Curated network of verified quality hotels for every budget.' },
]

const About = () => {
    const heroRef = useRef(null)
    const storyRef = useRef(null)
    const specRef = useRef(null)

    const heroInView = useInView(heroRef, { once: true, margin: '-60px' })
    const storyInView = useInView(storyRef, { once: true, margin: '-60px' })
    const specInView = useInView(specRef, { once: true, margin: '-60px' })

    return (
        <div className="page-transition">
            {/* Page Hero */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 overflow-hidden">
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-accent/10" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/5" />
                </div>
                <div className="container-custom relative">
                    <motion.div
                        ref={heroRef}
                        initial={{ opacity: 0, y: 30 }}
                        animate={heroInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="max-w-3xl"
                    >
                        <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-4">About BizStay</p>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-serif mb-6 leading-tight">
                            Your Trusted Hotel Booking Partner
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed">
                            BizStay is a professional hotel booking partner offering accommodation solutions across India for both corporates and families. We make hotel bookings simple, reliable, and cost-effective.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Story Section */}
            <section className="section-padding" ref={storyRef}>
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            animate={storyInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1560347876-aeef00ee58a1?w=800&q=80"
                                    alt="BizStay team at work"
                                    className="w-full h-80 md:h-[480px] object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary-900/40 to-transparent" />
                            </div>
                            {/* Floating badge */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={storyInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 flex items-center gap-4"
                            >
                                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
                                    <FaStar className="text-white text-xl" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-primary font-serif">500+</p>
                                    <p className="text-xs text-gray-500">Partner Hotels</p>
                                </div>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={storyInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-3">Our Story</p>
                            <h2 className="text-3xl md:text-4xl font-bold text-primary font-serif mb-6 leading-tight">
                                Simplifying Hotel Bookings <br />for Over a Decade
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-5">
                                BizStay was founded with one clear mission — to make hotel bookings effortless for businesses and families across India. We recognized the gap in the market for a reliable, personalized, and cost-effective booking service.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-8">
                                Today, we serve 100+ corporate clients and thousands of families, offering stays in 500+ verified hotels across 28 states. Whether you're booking for a board meeting or a family vacation, BizStay has you covered.
                            </p>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                {[
                                    { value: '100+', label: 'Corporate Clients' },
                                    { value: '10K+', label: 'Rooms Booked' },
                                    { value: '500+', label: 'Hotel Partners' },
                                    { value: '28', label: 'States Covered' },
                                ].map((item) => (
                                    <div key={item.label} className="bg-gray-50 rounded-xl p-4">
                                        <p className="text-2xl font-bold text-primary font-serif">{item.value}</p>
                                        <p className="text-sm text-gray-500">{item.label}</p>
                                    </div>
                                ))}
                            </div>

                            <Button to="/inquiry" size="lg" variant="primary">
                                Work With Us <FaArrowRight />
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Specializations */}
            <section className="section-padding bg-gray-50" ref={specRef}>
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={specInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-14"
                    >
                        <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-3">Expertise</p>
                        <h2 className="section-title">What We Specialize In</h2>
                        <p className="section-subtitle mx-auto text-gray-600">
                            We work with reliable 3, 4 & 5-star hotels to ensure comfort, safety, and value for money.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {specializations.map((item, i) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 40 }}
                                animate={specInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                            >
                                <Card className="h-full group">
                                    <div className="flex items-start gap-4">
                                        <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors duration-300">
                                            <item.icon className="text-lg text-primary group-hover:text-white transition-colors duration-300" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-primary mb-1.5">{item.title}</h3>
                                            <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Strip */}
            <section className="py-16 bg-accent">
                <div className="container-custom text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-white font-serif mb-4">Ready to Experience Hassle-Free Hotel Booking?</h2>
                    <p className="text-white/80 mb-8">Join 100+ companies and thousands of families who trust BizStay.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button to="/inquiry" variant="secondary" size="lg">Send Inquiry</Button>
                        <Button to="/contact" variant="ghost" size="lg" className="text-white border-2 border-white hover:bg-white hover:text-accent">
                            Contact Us
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About
