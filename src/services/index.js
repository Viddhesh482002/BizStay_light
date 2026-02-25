// services/index.js
// Placeholder for future backend integration
// All API calls will be added here when backend is ready

export const submitInquiry = async (formData) => {
    // TODO: Connect to backend API
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ success: true, message: 'Inquiry submitted successfully!' })
        }, 1000)
    })
}

export const submitContact = async (formData) => {
    // TODO: Connect to backend API
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ success: true, message: 'Message sent successfully!' })
        }, 1000)
    })
}
