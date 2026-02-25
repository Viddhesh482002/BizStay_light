import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
    FaBriefcase, FaUsers, FaBuilding, FaCalendarAlt, FaTruck,
    FaHome, FaPlane, FaGlassCheers, FaMountain, FaArrowRight
} from 'react-icons/fa'
import Card from '../components/Card'
import Button from '../components/Button'

const corporateServices = [
    {
        icon: FaBriefcase,
        title: 'Business Travel Booking',
        desc: 'Seamless hotel bookings for executives and employees traveling for work. Premium properties with corporate discounts and flexible check-in/out.',
    },
    {
        icon: FaBuilding,
        title: 'Bulk Room Booking (100–500 Rooms)',
        desc: 'Large-scale accommodation for major corporate events, company relocations, or employee onboarding programs.',
    },
    {
        icon: FaTruck,
        title: 'Project & Site Team Stay',
        desc: 'Long-stay accommodations for project teams stationed at remote locations or industrial sites across India.',
    },
    {
        icon: FaCalendarAlt,
        title: 'Conference & Event Accommodation',
        desc: 'Coordinated hotel bookings for conference delegates, seminars, training programs, and corporate gatherings.',
    },
    {
        icon: FaUsers,
        title: 'Employee Relocation Stay',
        desc: 'Comfortable transitional accommodations for employees moving to new cities, with extended stay options and competitive rates.',
    },
]

const familyServices = [
    {
        icon: FaHome,
        title: 'Family Vacation Booking',
        desc: "Curated family-friendly hotels across India's top destinations — mountains, beaches, heritage cities, and wildlife reserves.",
    },
    {
        icon: FaPlane,
        title: 'Group Travel Stay',
        desc: 'Coordinated accommodations for group tours, school trips, alumni reunions, and multi-family vacations.',
    },
    {
        icon: FaGlassCheers,
        title: 'Festival & Wedding Guest Accommodation',
        desc: 'Bulk bookings for wedding guests, festival gatherings, and special celebration events at quality venues.',
    },
    {
        icon: FaMountain,
        title: 'Weekend Getaway Bookings',
        desc: 'Quick weekend escapes to hill stations, beach resorts, and heritage properties with best available rates.',
    },
]

const ServiceCard = ({ icon: Icon, title, desc, index, isInView }) => (
    <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="h-full"
    >
        <Card className="h-full group">
            <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-5 group-hover:bg-primary transition-colors duration-300">
                <Icon className="text-xl text-primary group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-lg font-bold text-primary mb-3">{title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
        </Card>
    </motion.div>
)

const Services = () => {
    const heroRef = useRef(null)
    const corpRef = useRef(null)
    const famRef = useRef(null)

    const heroInView = useInView(heroRef, { once: true, margin: '-60px' })
    const corpInView = useInView(corpRef, { once: true, margin: '-80px' })
    const famInView = useInView(famRef, { once: true, margin: '-80px' })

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
                        <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-4">What We Offer</p>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-serif mb-6 leading-tight">
                            Services Tailored for <br />Every Traveller
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed mb-8">
                            Whether you're a corporation looking for bulk bookings or a family planning a vacation — BizStay has the perfect accommodation solution for you.
                        </p>
                        <Button to="/inquiry" variant="primary" size="lg">
                            Request a Quote <FaArrowRight />
                        </Button>
                    </motion.div>
                </div>
            </section>

            {/* Corporate Services */}
            <section className="section-padding" ref={corpRef}>
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={corpInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
                    >
                        <div>
                            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary rounded-full px-4 py-1.5 mb-4">
                                <FaBriefcase className="text-sm" />
                                <span className="text-sm font-semibold">Corporate Solutions</span>
                            </div>
                            <h2 className="section-title mb-2">Corporate Services</h2>
                            <p className="text-gray-600 max-w-xl">
                                Premium accommodation solutions designed specifically for businesses and corporate travel requirements.
                            </p>
                        </div>
                        <Button to="/inquiry" variant="outline">
                            Get Corporate Rates <FaArrowRight />
                        </Button>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {corporateServices.map((service, i) => (
                            <ServiceCard key={service.title} {...service} index={i} isInView={corpInView} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Divider */}
            <div className="h-2 bg-gradient-to-r from-primary via-accent to-primary opacity-20" />

            {/* Family Services */}
            <section className="section-padding bg-gray-50" ref={famRef}>
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={famInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
                    >
                        <div>
                            <div className="inline-flex items-center gap-2 bg-accent-50 text-accent-700 rounded-full px-4 py-1.5 mb-4">
                                <FaHome className="text-sm" />
                                <span className="text-sm font-semibold">Family Travel</span>
                            </div>
                            <h2 className="section-title mb-2">Family Services</h2>
                            <p className="text-gray-600 max-w-xl">
                                Warm, memorable stays curated for families, groups, and special occasions anywhere in India.
                            </p>
                        </div>
                        <Button to="/inquiry" variant="outline">
                            Plan Your Trip <FaArrowRight />
                        </Button>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
                        {familyServices.map((service, i) => (
                            <ServiceCard key={service.title} {...service} index={i} isInView={famInView} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-primary">
                <div className="container-custom text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-white font-serif mb-4">Not sure which service fits your needs?</h2>
                    <p className="text-white/70 mb-8 max-w-xl mx-auto">
                        Talk to our team — we'll help you find the perfect accommodation solution for your specific requirements.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button to="/inquiry" variant="primary" size="lg">Send Inquiry</Button>
                        <Button to="/contact" variant="secondary" size="lg">Contact Us</Button>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Services
