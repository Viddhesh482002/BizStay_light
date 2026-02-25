import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
    FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram,
    FaLinkedin, FaTwitter, FaCheckCircle, FaPaperPlane, FaExclamationCircle
} from 'react-icons/fa'
import { submitContact } from '../services'

const initialForm = { name: '', email: '', phone: '', subject: '', message: '' }

const validate = (form) => {
    const errors = {}
    if (!form.name.trim()) errors.name = 'Name is required.'
    if (!form.email.trim()) {
        errors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        errors.email = 'Enter a valid email address.'
    }
    if (!form.subject.trim()) errors.subject = 'Subject is required.'
    if (!form.message.trim()) errors.message = 'Message is required.'
    return errors
}

const inputClass = (hasError) =>
    `w-full px-4 py-3 rounded-lg border text-sm transition-all duration-200 
   focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary
   ${hasError ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white hover:border-gray-300'}`

const Field = ({ label, error, required, htmlFor, children }) => (
    <div>
        <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700 mb-1.5">
            {label} {required && <span className="text-accent">*</span>}
        </label>
        {children}
        <AnimatePresence>
            {error && (
                <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-1.5 text-xs text-red-500 flex items-center gap-1"
                >
                    <FaExclamationCircle /> {error}
                </motion.p>
            )}
        </AnimatePresence>
    </div>
)

const contactDetails = [
    {
        icon: FaPhone,
        label: 'Phone',
        value: '+91 99999 99999',
        href: 'tel:+919999999999',
        desc: 'Mon – Sat, 9 AM to 7 PM',
    },
    {
        icon: FaEnvelope,
        label: 'Email',
        value: 'info@bizstay.in',
        href: 'mailto:info@bizstay.in',
        desc: 'We reply within 24 hours',
    },
    {
        icon: FaMapMarkerAlt,
        label: 'Address',
        value: 'Pan India Operations',
        href: null,
        desc: 'Serving all 28 states',
    },
]

const Contact = () => {
    const [form, setForm] = useState(initialForm)
    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const heroRef = useRef(null)
    const contentRef = useRef(null)
    const heroInView = useInView(heroRef, { once: true })
    const contentInView = useInView(contentRef, { once: true, margin: '-60px' })

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const newErrors = validate(form)
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }
        setIsSubmitting(true)
        await submitContact(form)
        setIsSubmitting(false)
        setIsSuccess(true)
        setForm(initialForm)
    }

    return (
        <div className="page-transition">
            {/* Hero */}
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
                        className="max-w-2xl"
                    >
                        <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-4">Get in Touch</p>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-serif mb-6 leading-tight">
                            Contact Us
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed">
                            Have questions or need a custom quote? Our team is here to help you find the perfect accommodation solution.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Details + Form */}
            <section className="section-padding bg-gray-50" ref={contentRef}>
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                        {/* Left — Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={contentInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6 }}
                            className="lg:col-span-2 space-y-6"
                        >
                            <div>
                                <h2 className="text-2xl font-bold text-primary font-serif mb-2">Contact Information</h2>
                                <p className="text-gray-600 text-sm">Reach us through any of these channels and we'll get back to you quickly.</p>
                            </div>

                            {contactDetails.map((detail) => (
                                <div key={detail.label} className="flex items-start gap-4 bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200">
                                    <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                                        <detail.icon className="text-white text-sm" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{detail.label}</p>
                                        {detail.href ? (
                                            <a href={detail.href} className="font-semibold text-primary hover:text-accent transition-colors duration-200 block">
                                                {detail.value}
                                            </a>
                                        ) : (
                                            <p className="font-semibold text-primary">{detail.value}</p>
                                        )}
                                        <p className="text-xs text-gray-500 mt-0.5">{detail.desc}</p>
                                    </div>
                                </div>
                            ))}

                            {/* Social Links */}
                            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Follow Us</p>
                                <div className="flex gap-3">
                                    {[
                                        { icon: FaFacebook, href: '#', label: 'Facebook', color: 'hover:bg-blue-600' },
                                        { icon: FaInstagram, href: '#', label: 'Instagram', color: 'hover:bg-pink-600' },
                                        { icon: FaLinkedin, href: '#', label: 'LinkedIn', color: 'hover:bg-blue-700' },
                                        { icon: FaTwitter, href: '#', label: 'Twitter', color: 'hover:bg-sky-500' },
                                    ].map(({ icon: Icon, href, label, color }) => (
                                        <motion.a
                                            key={label}
                                            href={href}
                                            aria-label={label}
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                            className={`w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500 ${color} hover:text-white transition-all duration-200`}
                                        >
                                            <Icon className="text-sm" />
                                        </motion.a>
                                    ))}
                                </div>
                            </div>

                            {/* Map Placeholder */}
                            <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm h-52 bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center">
                                <div className="text-center">
                                    <FaMapMarkerAlt className="text-4xl text-primary mx-auto mb-2 opacity-50" />
                                    <p className="text-sm text-primary/60 font-medium">Pan India Operations</p>
                                    <p className="text-xs text-gray-400 mt-1">Interactive map coming soon</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right — Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={contentInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="lg:col-span-3"
                        >
                            <AnimatePresence mode="wait">
                                {isSuccess ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="bg-white rounded-2xl shadow-xl p-10 text-center h-full flex flex-col items-center justify-center min-h-[400px]"
                                    >
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                                            className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-5"
                                        >
                                            <FaCheckCircle className="text-3xl text-green-500" />
                                        </motion.div>
                                        <h3 className="text-xl font-bold text-primary font-serif mb-2">Message Sent!</h3>
                                        <p className="text-gray-600 text-sm mb-6">We'll get back to you within 24 hours.</p>
                                        <button onClick={() => setIsSuccess(false)} className="btn-primary text-sm">
                                            Send Another Message
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="bg-white rounded-2xl shadow-xl overflow-hidden"
                                    >
                                        <div className="bg-gradient-to-r from-primary to-primary-700 px-8 py-6">
                                            <h2 className="text-xl font-bold text-white font-serif">Send Us a Message</h2>
                                            <p className="text-white/70 text-xs mt-1">Fields marked <span className="text-accent">*</span> are required.</p>
                                        </div>
                                        <form onSubmit={handleSubmit} noValidate className="p-8 space-y-5">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                                <Field label="Your Name" htmlFor="name" required error={errors.name}>
                                                    <input
                                                        id="name"
                                                        name="name"
                                                        type="text"
                                                        value={form.name}
                                                        onChange={handleChange}
                                                        placeholder="John Doe"
                                                        className={inputClass(errors.name)}
                                                    />
                                                </Field>
                                                <Field label="Email Address" htmlFor="email" required error={errors.email}>
                                                    <input
                                                        id="email"
                                                        name="email"
                                                        type="email"
                                                        value={form.email}
                                                        onChange={handleChange}
                                                        placeholder="john@example.com"
                                                        className={inputClass(errors.email)}
                                                    />
                                                </Field>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                                <Field label="Phone Number" htmlFor="phone" error={errors.phone}>
                                                    <input
                                                        id="phone"
                                                        name="phone"
                                                        type="tel"
                                                        value={form.phone}
                                                        onChange={handleChange}
                                                        placeholder="+91 98765 43210"
                                                        className={inputClass(false)}
                                                    />
                                                </Field>
                                                <Field label="Subject" htmlFor="subject" required error={errors.subject}>
                                                    <input
                                                        id="subject"
                                                        name="subject"
                                                        type="text"
                                                        value={form.subject}
                                                        onChange={handleChange}
                                                        placeholder="How can we help?"
                                                        className={inputClass(errors.subject)}
                                                    />
                                                </Field>
                                            </div>

                                            <Field label="Message" htmlFor="message" required error={errors.message}>
                                                <textarea
                                                    id="message"
                                                    name="message"
                                                    rows={5}
                                                    value={form.message}
                                                    onChange={handleChange}
                                                    placeholder="Write your message here..."
                                                    className={`${inputClass(errors.message)} resize-none`}
                                                />
                                            </Field>

                                            <div className="pt-2">
                                                <motion.button
                                                    type="submit"
                                                    disabled={isSubmitting}
                                                    whileHover={{ scale: 1.02, y: -2 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    className="w-full btn-primary py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                                                >
                                                    {isSubmitting ? (
                                                        <span className="flex items-center justify-center gap-2">
                                                            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                                            </svg>
                                                            Sending...
                                                        </span>
                                                    ) : (
                                                        <span className="flex items-center justify-center gap-2">
                                                            <FaPaperPlane /> Send Message
                                                        </span>
                                                    )}
                                                </motion.button>
                                            </div>
                                        </form>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Contact
