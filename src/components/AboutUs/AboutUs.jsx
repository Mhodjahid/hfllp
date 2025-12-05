import React from 'react'
import AnimatedSection from '../AnimatedSection/AnimatedSection'
import AboutImage from '../../assets/images/basket-full-vegetables.png'

const AboutUs = () => {
    return (
        <div className='min-h-screen pt-40 pb-20'>
            <div className='max-w-[1400px] mx-auto px-10'>
                <AnimatedSection animation="fade-down">
                    <h1 className='text-5xl font-bold text-zinc-800 mb-4'>About Us</h1>
                    <div className='w-20 h-1 bg-orange-500 mb-12'></div>
                </AnimatedSection>

                <div className='grid md:grid-cols-2 gap-12 items-center'>
                    {/* Left Side - Content */}
                    <AnimatedSection animation="fade-right" delay={200}>
                        <div className='bg-white p-10 rounded-2xl shadow-2xl'>
                            <h2 className='text-3xl font-bold text-zinc-800 mb-6'>
                                Welcome to Grocify
                            </h2>
                            <p className='text-zinc-600 text-lg mb-6 leading-relaxed'>
                                We are dedicated to providing you with the freshest and highest quality organic products. Our mission is to make healthy eating accessible and convenient for everyone.
                            </p>
                            <p className='text-zinc-600 text-lg mb-6 leading-relaxed'>
                                Since our establishment, we have been committed to sourcing the best organic fruits, vegetables, dairy products, and more from trusted local farms and suppliers.
                            </p>
                            <div className='space-y-4 mt-8'>
                                <div className='flex items-start gap-4'>
                                    <div className='w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0'>
                                        <span className='text-white text-xl font-bold'>✓</span>
                                    </div>
                                    <div>
                                        <h3 className='text-xl font-bold text-zinc-800 mb-2'>100% Organic</h3>
                                        <p className='text-zinc-600'>All our products are certified organic and pesticide-free.</p>
                                    </div>
                                </div>
                                <div className='flex items-start gap-4'>
                                    <div className='w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0'>
                                        <span className='text-white text-xl font-bold'>✓</span>
                                    </div>
                                    <div>
                                        <h3 className='text-xl font-bold text-zinc-800 mb-2'>Fresh Daily</h3>
                                        <p className='text-zinc-600'>We deliver fresh products daily to ensure maximum freshness.</p>
                                    </div>
                                </div>
                                <div className='flex items-start gap-4'>
                                    <div className='w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0'>
                                        <span className='text-white text-xl font-bold'>✓</span>
                                    </div>
                                    <div>
                                        <h3 className='text-xl font-bold text-zinc-800 mb-2'>Quality Assured</h3>
                                        <p className='text-zinc-600'>Every product goes through strict quality checks.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>

                    {/* Right Side - Image */}
                    <AnimatedSection animation="fade-left" delay={400}>
                        <div className='relative'>
                            <div className='bg-orange-100 rounded-2xl p-8 shadow-xl'>
                                <img
                                    src={AboutImage}
                                    alt='About Grocify'
                                    className='w-full h-auto object-contain'
                                />
                            </div>
                            <div className='absolute -bottom-6 -right-6 bg-orange-500 text-white p-6 rounded-xl shadow-lg'>
                                <p className='text-4xl font-bold'>5+</p>
                                <p className='text-sm'>Years Experience</p>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </div>
    )
}

export default AboutUs
