import React, { useState } from 'react'
import AnimatedSection from '../AnimatedSection/AnimatedSection'
import ContactBg from '../../assets/images/fresh-fruits.png'

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        alert('Thank you for contacting us! We will get back to you soon.')
        setFormData({ name: '', email: '', phone: '', message: '' })
    }

    return (
        <div className='min-h-screen pt-40 pb-20 relative'>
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
                        <div className='bg-white p-10 rounded-2xl shadow-2xl'>
                            <h2 className='text-3xl font-bold text-zinc-800 mb-3'>
                                Get In Touch
                            </h2>
                            <p className='text-zinc-600 mb-8'>
                                Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                            </p>

                            <form onSubmit={handleSubmit} className='space-y-6'>
                                <div>
                                    <label htmlFor='name' className='block text-zinc-800 font-semibold mb-2 text-lg'>
                                        Your Name
                                    </label>
                                    <input
                                        type='text'
                                        id='name'
                                        name='name'
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className='w-full px-4 py-3 border-2 border-zinc-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors text-zinc-800'
                                        placeholder='Enter your name'
                                    />
                                </div>

                                <div>
                                    <label htmlFor='email' className='block text-zinc-800 font-semibold mb-2 text-lg'>
                                        Email Address
                                    </label>
                                    <input
                                        type='email'
                                        id='email'
                                        name='email'
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className='w-full px-4 py-3 border-2 border-zinc-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors text-zinc-800'
                                        placeholder='Enter your email'
                                    />
                                </div>

                                <div>
                                    <label htmlFor='phone' className='block text-zinc-800 font-semibold mb-2 text-lg'>
                                        Phone Number
                                    </label>
                                    <input
                                        type='tel'
                                        id='phone'
                                        name='phone'
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        className='w-full px-4 py-3 border-2 border-zinc-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors text-zinc-800'
                                        placeholder='Enter your phone number'
                                    />
                                </div>

                                <div>
                                    <label htmlFor='message' className='block text-zinc-800 font-semibold mb-2 text-lg'>
                                        Message
                                    </label>
                                    <textarea
                                        id='message'
                                        name='message'
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows='5'
                                        className='w-full px-4 py-3 border-2 border-zinc-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors text-zinc-800 resize-none'
                                        placeholder='Write your message here...'
                                    ></textarea>
                                </div>

                                <button
                                    type='submit'
                                    className='w-full bg-gradient-to-b from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl'
                                >
                                    Send Message
                                </button>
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
                                            info@grocify.com<br />
                                            support@grocify.com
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
