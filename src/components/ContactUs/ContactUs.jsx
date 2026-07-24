import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import AnimatedSection from '../AnimatedSection/AnimatedSection'
import ContactBg from '../../assets/images/fresh-fruits.png'
import ProductsList from '../ProductsList/ProductsList'

// ─── EmailJS Config ───────────────────────────────────────────
const EMAILJS_SERVICE_ID = 'service_9l1f93b'
const EMAILJS_TEMPLATE_ID = 'template_lj5hv8q'
const EMAILJS_PUBLIC_KEY = 'j0_iK8HCdMFFPkLfY'
// ─────────────────────────────────────────────────────────────

const ContactUs = () => {
    const formRef = useRef()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        product: '',
        quantity: 1,
        unit: 'kg',
        message: ''
    })
    const [status, setStatus] = useState('idle')
    const [showPopup, setShowPopup] = useState(false)
    const [errors, setErrors] = useState({})
    const [btnClicked, setBtnClicked] = useState(false)

    const validate = () => {
        const newErrors = {}
        if (!formData.name.trim()) newErrors.name = 'Name is required'
        if (!formData.email.trim()) newErrors.email = 'Email is required'
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Enter a valid email'
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
        if (!formData.address.trim()) newErrors.address = 'Address is required'
        if (!formData.product) newErrors.product = 'Please select a product'
        if (!formData.message.trim()) newErrors.message = 'Message is required'
        return newErrors
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setBtnClicked(true)
        const newErrors = validate()
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            setTimeout(() => setBtnClicked(false), 1000)
            return
        }
        setErrors({})
        setStatus('sending')

        const templateParams = {
            from_name: formData.name,
            from_email: formData.email,
            phone: formData.phone,
            address: formData.address,
            product: formData.product,
            quantity: `${formData.quantity} ${formData.unit}`,
            message: formData.message,
            to_email: 'ahmedjahid032@gmail.com',
        }

        // ─── REAL EmailJS ───
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY)
            .then(() => {
                setStatus('success')
                setShowPopup(true)
                setFormData({ name: '', email: '', phone: '', address: '', product: '', quantity: 1, unit: 'kg', message: '' })
                setTimeout(() => setStatus('idle'), 5000)
            })
            .catch(() => {
                setStatus('error')
                setTimeout(() => setStatus('idle'), 5000)
            })
    }

    return (
        <div className='min-h-screen pt-40 pb-20 relative'>

            {/* Success Popup */}
            {showPopup && (
                <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm'>
                    <div className='bg-white rounded-2xl shadow-2xl p-10 max-w-md w-full mx-4 text-center animate-bounce-once'>
                        <div className='w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5'>
                            <span className='text-5xl'>✅</span>
                        </div>
                        <h2 className='text-2xl font-bold text-zinc-800 mb-2'>Query Sent Successfully!</h2>
                        <p className='text-zinc-500 mb-2'>Thank you, <span className='font-semibold text-orange-500'>{formData.name || 'Customer'}</span>!</p>
                        <p className='text-zinc-400 text-sm mb-8'>We have received your query and will get back to you as soon as possible.</p>
                        <button
                            onClick={() => setShowPopup(false)}
                            className='bg-gradient-to-b from-orange-500 to-orange-600 text-white px-8 py-3 rounded-lg font-semibold hover:scale-105 transition-all duration-300 hover:shadow-lg'
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
            {/* Background Image */}
            <div
                className='absolute inset-0 bg-cover bg-center opacity-10'
                style={{ backgroundImage: `url(${ContactBg})` }}
            ></div>

            <div className='max-w-[1400px] mx-auto px-10 relative z-10'>
                <AnimatedSection animation="fade-down">
                    <h1 className='text-5xl font-bold text-zinc-800 mb-4'>Contact Us</h1>
                    <div className='w-20 h-1 bg-orange-500 mb-12'></div>
                </AnimatedSection>

                <div className='grid md:grid-cols-2 gap-12 items-start'>
                    {/* Left Side - Form */}
                    <AnimatedSection animation="fade-right" delay={200}>
                        <div className='bg-white p-6 rounded-2xl shadow-2xl'>
                            <h2 className='text-2xl font-bold text-zinc-800 mb-2'>
                                Get In Touch
                            </h2>
                            <p className='text-zinc-500 text-sm mb-6'>
                                Have questions? Send us a message and we'll respond as soon as possible.
                            </p>

                            <form ref={formRef} onSubmit={handleSubmit} className='space-y-4'>
                                <div>
                                    <label htmlFor='name' className='block text-zinc-800 font-semibold mb-1.5 text-base'>
                                        Your Name
                                    </label>
                                    <input
                                        type='text'
                                        id='name'
                                        name='name'
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition-colors text-zinc-800 text-base ${errors.name ? 'border-red-400' : 'border-zinc-200 focus:border-orange-500'}`}
                                        placeholder='Enter your name'
                                    />
                                    {errors.name && <p className='text-red-500 text-xs mt-1'>{errors.name}</p>}
                                </div>

                                <div>
                                    <label htmlFor='email' className='block text-zinc-800 font-semibold mb-1.5 text-base'>
                                        Email Address
                                    </label>
                                    <input
                                        type='email'
                                        id='email'
                                        name='email'
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition-colors text-zinc-800 text-base ${errors.email ? 'border-red-400' : 'border-zinc-200 focus:border-orange-500'}`}
                                        placeholder='Enter your email'
                                    />
                                    {errors.email && <p className='text-red-500 text-xs mt-1'>{errors.email}</p>}
                                </div>

                                <div>
                                    <label htmlFor='phone' className='block text-zinc-800 font-semibold mb-1.5 text-base'>
                                        Phone Number
                                    </label>
                                    <input
                                        type='tel'
                                        id='phone'
                                        name='phone'
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition-colors text-zinc-800 text-base ${errors.phone ? 'border-red-400' : 'border-zinc-200 focus:border-orange-500'}`}
                                        placeholder='Enter your phone number'
                                    />
                                    {errors.phone && <p className='text-red-500 text-xs mt-1'>{errors.phone}</p>}
                                </div>

                                <div>
                                    <label htmlFor='address' className='block text-zinc-800 font-semibold mb-1.5 text-base'>
                                        Address
                                    </label>
                                    <input
                                        type='text'
                                        id='address'
                                        name='address'
                                        value={formData.address}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition-colors text-zinc-800 text-base ${errors.address ? 'border-red-400' : 'border-zinc-200 focus:border-orange-500'}`}
                                        placeholder='Enter your address'
                                    />
                                    {errors.address && <p className='text-red-500 text-xs mt-1'>{errors.address}</p>}
                                </div>

                                <div>
                                    <label htmlFor='product' className='block text-zinc-800 font-semibold mb-1.5 text-base'>
                                        Select Product
                                    </label>
                                    <select
                                        id='product'
                                        name='product'
                                        value={formData.product}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition-colors text-zinc-800 text-base appearance-none cursor-pointer ${errors.product ? 'border-red-400' : 'border-zinc-200 focus:border-orange-500'}`}
                                    >
                                        <option value=''>-- Select a product --</option>
                                        {ProductsList.map(product => (
                                            <option key={product.id} value={product.name}>
                                                {product.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.product && <p className='text-red-500 text-xs mt-1'>{errors.product}</p>}
                                </div>

                                <div>
                                    <label className='block text-zinc-800 font-semibold mb-1.5 text-base'>
                                        Quantity
                                    </label>
                                    {/* Unit Selector */}
                                    <div className='flex gap-2 mb-3'>
                                        {['kg', 'boxes', 'pieces'].map(u => (
                                            <button
                                                key={u}
                                                type='button'
                                                onClick={() => setFormData({ ...formData, unit: u })}
                                                className={`px-4 py-1.5 rounded-full text-sm font-semibold border-2 transition-all duration-200 capitalize ${formData.unit === u ? 'bg-orange-500 border-orange-500 text-white' : 'border-zinc-200 text-zinc-500 hover:border-orange-400 hover:text-orange-400'}`}
                                            >
                                                {u}
                                            </button>
                                        ))}
                                    </div>
                                    {/* Slider */}
                                    <div className='w-full px-4 py-4 border-2 border-zinc-200 rounded-lg'>
                                        <div className='flex justify-between items-center mb-3'>
                                            <span className='text-zinc-400 text-sm'>1</span>
                                            <span className='text-orange-500 font-bold text-xl'>
                                                {formData.quantity} <span className='text-sm font-semibold text-zinc-500'>{formData.unit}</span>
                                            </span>
                                            <span className='text-zinc-400 text-sm'>100</span>
                                        </div>
                                        <input
                                            type='range'
                                            name='quantity'
                                            min='1'
                                            max='100'
                                            value={formData.quantity}
                                            onChange={handleChange}
                                            style={{
                                                background: `linear-gradient(to right, #f97316 0%, #f97316 ${formData.quantity}%, #e4e4e7 ${formData.quantity}%, #e4e4e7 100%)`
                                            }}
                                            className='w-full h-2 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-orange-500 [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white'
                                        />
                                        <div className='flex justify-between mt-2'>
                                            {[1, 25, 50, 75, 100].map(mark => (
                                                <span key={mark} className='text-xs text-zinc-400'>{mark}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor='message' className='block text-zinc-800 font-semibold mb-1.5 text-base'>
                                        Message
                                    </label>
                                    <textarea
                                        id='message'
                                        name='message'
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows='3'
                                        className={`w-full px-4 py-2.5 border-2 rounded-lg focus:outline-none transition-colors text-zinc-800 text-base resize-none ${errors.message ? 'border-red-400' : 'border-zinc-200 focus:border-orange-500'}`}
                                        placeholder='Write your message here...'
                                    ></textarea>
                                    {errors.message && <p className='text-red-500 text-xs mt-1'>{errors.message}</p>}
                                </div>

                                <button
                                    type='submit'
                                    disabled={status === 'sending'}
                                    className='w-full bg-gradient-to-b from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 rounded-lg text-base font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100'
                                >
                                    {btnClicked ? 'Please wait...' : 'Submit'}
                                </button>

                                {/* Success / Error Message */}
                                {status === 'error' && (
                                    <div className='flex items-center gap-3 bg-red-50 border-2 border-red-400 text-red-700 px-4 py-3 rounded-lg font-semibold'>
                                        <span className='text-xl'>❌</span>
                                        Something went wrong. Please try again.
                                    </div>
                                )}
                            </form>
                        </div>
                    </AnimatedSection>

                    {/* Right Side - Contact Info */}
                    <AnimatedSection animation="fade-left" delay={400}>
                        <div className='space-y-6'>
                            <div className='bg-white p-8 rounded-2xl shadow-xl'>
                                <div className='flex items-start gap-4'>
                                    <div className='w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0'>
                                        <span className='text-white text-2xl'>📍</span>
                                    </div>
                                    <div>
                                        <h3 className='text-2xl font-bold text-zinc-800 mb-2'>Our Location</h3>
                                        <p className='text-zinc-600 text-lg'>
                                            123 Organic Street<br />
                                            Fresh Market, City 12345
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className='bg-white p-8 rounded-2xl shadow-xl'>
                                <div className='flex items-start gap-4'>
                                    <div className='w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0'>
                                        <span className='text-white text-2xl'>📞</span>
                                    </div>
                                    <div>
                                        <h3 className='text-2xl font-bold text-zinc-800 mb-2'>Phone Number</h3>
                                        <p className='text-zinc-600 text-lg'>
                                            +1 (555) 123-4567<br />
                                            +1 (555) 987-6543
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className='bg-white p-8 rounded-2xl shadow-xl'>
                                <div className='flex items-start gap-4'>
                                    <div className='w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0'>
                                        <span className='text-white text-2xl'>✉️</span>
                                    </div>
                                    <div>
                                        <h3 className='text-2xl font-bold text-zinc-800 mb-2'>Email Address</h3>
                                        <p className='text-zinc-600 text-lg'>
                                            info@hfllp.com<br />
                                            support@hfllp.com
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className='bg-white p-8 rounded-2xl shadow-xl'>
                                <div className='flex items-start gap-4'>
                                    <div className='w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0'>
                                        <span className='text-white text-2xl'>🕐</span>
                                    </div>
                                    <div>
                                        <h3 className='text-2xl font-bold text-zinc-800 mb-2'>Working Hours</h3>
                                        <p className='text-zinc-600 text-lg'>
                                            Mon - Fri: 9:00 AM - 8:00 PM<br />
                                            Sat - Sun: 10:00 AM - 6:00 PM
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </div>
    )
}

export default ContactUs
