import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FaCheckCircle, FaPaperPlane, FaExclamationCircle } from 'react-icons/fa'
import { submitInquiry } from '../services'

const bookingTypes = [
    'Business Travel',
    'Bulk Booking (Corporate)',
    'Project / Site Team Stay',
    'Conference & Event',
    'Employee Relocation',
    'Family Vacation',
    'Group Travel',
    'Wedding Guest Accommodation',
    'Weekend Getaway',
    'Other',
]

const initialForm = {
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    bookingType: '',
    numRooms: '',
    cityPreference: '',
    checkIn: '',
    checkOut: '',
    message: '',
}

const validate = (form) => {
    const errors = {}
    if (!form.fullName.trim()) errors.fullName = 'Full name is required.'
    if (!form.email.trim()) {
        errors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        errors.email = 'Please enter a valid email address.'
    }
    if (!form.phone.trim()) {
        errors.phone = 'Phone number is required.'
    } else if (!/^\+?[\d\s\-()]{7,15}$/.test(form.phone)) {
        errors.phone = 'Please enter a valid phone number.'
    }
    if (!form.bookingType) errors.bookingType = 'Please select a booking type.'
    if (!form.numRooms.trim()) {
        errors.numRooms = 'Number of rooms is required.'
    } else if (isNaN(form.numRooms) || Number(form.numRooms) < 1) {
        errors.numRooms = 'Please enter a valid number of rooms.'
    }
    if (!form.cityPreference.trim()) errors.cityPreference = 'City preference is required.'
    if (!form.checkIn) errors.checkIn = 'Check-in date is required.'
    if (!form.checkOut) {
        errors.checkOut = 'Check-out date is required.'
    } else if (form.checkIn && form.checkOut <= form.checkIn) {
        errors.checkOut = 'Check-out must be after check-in date.'
    }
    return errors
}

const FormField = ({ label, error, required, children, htmlFor }) => (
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
                    exit={{ opacity: 0, y: -4 }}
                    className="mt-1.5 text-xs text-red-500 flex items-center gap-1"
                >
                    <FaExclamationCircle /> {error}
                </motion.p>
            )}
        </AnimatePresence>
    </div>
)

const inputClass = (hasError) =>
    `w-full px-4 py-3 rounded-lg border text-sm transition-all duration-200 
   focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary
   ${hasError ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white hover:border-gray-300'}`

const Inquiry = () => {
    const [form, setForm] = useState(initialForm)
    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const heroRef = useRef(null)
    const formRef = useRef(null)
    const heroInView = useInView(heroRef, { once: true })
    const formInView = useInView(formRef, { once: true, margin: '-60px' })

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
        await submitInquiry(form)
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
                        className="max-w-3xl"
                    >
                        <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-4">Get a Quote</p>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-serif mb-6 leading-tight">
                            Send Us Your <br />Inquiry
                        </h1>
                        <p className="text-white/75 text-lg leading-relaxed">
                            Fill in the details below and our team will get back to you within 24 hours with the best available options for your stay.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Form Section */}
            <section className="section-padding bg-gray-50" ref={formRef}>
                <div className="container-custom max-w-4xl">
                    <AnimatePresence mode="wait">
                        {isSuccess ? (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5 }}
                                className="bg-white rounded-3xl shadow-xl p-12 md:p-20 text-center"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                                    className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6"
                                >
                                    <FaCheckCircle className="text-4xl text-green-500" />
                                </motion.div>
                                <h2 className="text-2xl md:text-3xl font-bold text-primary font-serif mb-3">
                                    Inquiry Received!
                                </h2>
                                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                                    Thank you for reaching out. Our team will review your inquiry and contact you within 24 hours with the best available options.
                                </p>
                                <button
                                    onClick={() => setIsSuccess(false)}
                                    className="btn-primary"
                                >
                                    Submit Another Inquiry
                                </button>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="form"
                                initial={{ opacity: 0, y: 30 }}
                                animate={formInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6 }}
                                className="bg-white rounded-3xl shadow-xl overflow-hidden"
                            >
                                {/* Form Header */}
                                <div className="bg-gradient-to-r from-primary to-primary-700 p-8 md:p-10">
                                    <h2 className="text-2xl font-bold text-white font-serif mb-1">Booking Inquiry Form</h2>
                                    <p className="text-white/70 text-sm">Fields marked with <span className="text-accent">*</span> are required.</p>
                                </div>

                                <form onSubmit={handleSubmit} noValidate className="p-8 md:p-10">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Full Name */}
                                        <FormField label="Full Name" htmlFor="fullName" required error={errors.fullName}>
                                            <input
                                                id="fullName"
                                                name="fullName"
                                                type="text"
                                                value={form.fullName}
                                                onChange={handleChange}
                                                placeholder="John Doe"
                                                className={inputClass(errors.fullName)}
                                            />
                                        </FormField>

                                        {/* Company Name */}
                                        <FormField label="Company Name" htmlFor="companyName" error={errors.companyName}>
                                            <input
                                                id="companyName"
                                                name="companyName"
                                                type="text"
                                                value={form.companyName}
                                                onChange={handleChange}
                                                placeholder="Optional"
                                                className={inputClass(false)}
                                            />
                                        </FormField>

                                        {/* Email */}
                                        <FormField label="Email Address" htmlFor="email" required error={errors.email}>
                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                placeholder="john@company.com"
                                                className={inputClass(errors.email)}
                                            />
                                        </FormField>

                                        {/* Phone */}
                                        <FormField label="Phone Number" htmlFor="phone" required error={errors.phone}>
                                            <input
                                                id="phone"
                                                name="phone"
                                                type="tel"
                                                value={form.phone}
                                                onChange={handleChange}
                                                placeholder="+91 98765 43210"
                                                className={inputClass(errors.phone)}
                                            />
                                        </FormField>

                                        {/* Booking Type */}
                                        <FormField label="Type of Booking" htmlFor="bookingType" required error={errors.bookingType}>
                                            <select
                                                id="bookingType"
                                                name="bookingType"
                                                value={form.bookingType}
                                                onChange={handleChange}
                                                className={inputClass(errors.bookingType)}
                                            >
                                                <option value="">Select booking type</option>
                                                {bookingTypes.map(t => <option key={t} value={t}>{t}</option>)}
                                            </select>
                                        </FormField>

                                        {/* Number of Rooms */}
                                        <FormField label="Number of Rooms" htmlFor="numRooms" required error={errors.numRooms}>
                                            <input
                                                id="numRooms"
                                                name="numRooms"
                                                type="number"
                                                min="1"
                                                value={form.numRooms}
                                                onChange={handleChange}
                                                placeholder="e.g. 10"
                                                className={inputClass(errors.numRooms)}
                                            />
                                        </FormField>

                                        {/* City Preference */}
                                        <FormField label="City Preference" htmlFor="cityPreference" required error={errors.cityPreference}>
                                            <input
                                                id="cityPreference"
                                                name="cityPreference"
                                                type="text"
                                                value={form.cityPreference}
                                                onChange={handleChange}
                                                placeholder="e.g. Mumbai, Delhi, Pune"
                                                className={inputClass(errors.cityPreference)}
                                            />
                                        </FormField>

                                        {/* Check-in */}
                                        <FormField label="Check-in Date" htmlFor="checkIn" required error={errors.checkIn}>
                                            <input
                                                id="checkIn"
                                                name="checkIn"
                                                type="date"
                                                value={form.checkIn}
                                                onChange={handleChange}
                                                min={new Date().toISOString().split('T')[0]}
                                                className={inputClass(errors.checkIn)}
                                            />
                                        </FormField>

                                        {/* Check-out */}
                                        <FormField label="Check-out Date" htmlFor="checkOut" required error={errors.checkOut}>
                                            <input
                                                id="checkOut"
                                                name="checkOut"
                                                type="date"
                                                value={form.checkOut}
                                                onChange={handleChange}
                                                min={form.checkIn || new Date().toISOString().split('T')[0]}
                                                className={inputClass(errors.checkOut)}
                                            />
                                        </FormField>
                                    </div>

                                    {/* Message */}
                                    <div className="mt-6">
                                        <FormField label="Additional Message" htmlFor="message" error={errors.message}>
                                            <textarea
                                                id="message"
                                                name="message"
                                                rows={4}
                                                value={form.message}
                                                onChange={handleChange}
                                                placeholder="Tell us any special requirements, preferences, or additional details..."
                                                className={`${inputClass(false)} resize-none`}
                                            />
                                        </FormField>
                                    </div>

                                    <div className="mt-8">
                                        <motion.button
                                            type="submit"
                                            disabled={isSubmitting}
                                            whileHover={{ scale: 1.02, y: -2 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="w-full sm:w-auto btn-primary py-4 px-10 text-base disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                                        >
                                            {isSubmitting ? (
                                                <span className="flex items-center gap-2">
                                                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                                    </svg>
                                                    Submitting...
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-2">
                                                    <FaPaperPlane /> Submit Inquiry
                                                </span>
                                            )}
                                        </motion.button>
                                    </div>
                                </form>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>
        </div>
    )
}

export default Inquiry
