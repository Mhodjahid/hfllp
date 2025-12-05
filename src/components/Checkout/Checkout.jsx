import React, { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { useNavigate } from 'react-router-dom'
import AnimatedSection from '../AnimatedSection/AnimatedSection'

const Checkout = () => {
    const navigate = useNavigate()
    const { cartItems, getCartTotal, clearCart } = useCart()
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        paymentMethod: 'cash'
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        alert('Order placed successfully! Thank you for shopping with us.')
        clearCart()
        navigate('/')
    }

    if (cartItems.length === 0) {
        navigate('/cart')
        return null
    }

    return (
        <div className='min-h-screen pt-40 pb-20 bg-zinc-50'>
            <div className='max-w-[1400px] mx-auto px-10'>
                <AnimatedSection animation="fade-down">
                    <h1 className='text-4xl font-bold text-zinc-800 mb-2'>Checkout</h1>
                    <p className='text-zinc-600 mb-10'>Complete your order</p>
                </AnimatedSection>

                <div className='grid md:grid-cols-3 gap-10'>
                    {/* Left Side - Billing Form */}
                    <div className='md:col-span-2'>
                        <AnimatedSection animation="fade-right" delay={200}>
                            <form onSubmit={handleSubmit} className='bg-white p-8 rounded-2xl shadow-xl'>
                                <h2 className='text-2xl font-bold text-zinc-800 mb-6'>Billing Information</h2>

                                <div className='grid md:grid-cols-2 gap-6 mb-6'>
                                    <div>
                                        <label className='block text-zinc-800 font-semibold mb-2'>First Name</label>
                                        <input
                                            type='text'
                                            name='firstName'
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            required
                                            className='w-full px-4 py-3 border-2 border-zinc-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors'
                                            placeholder='John'
                                        />
                                    </div>
                                    <div>
                                        <label className='block text-zinc-800 font-semibold mb-2'>Last Name</label>
                                        <input
                                            type='text'
                                            name='lastName'
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            required
                                            className='w-full px-4 py-3 border-2 border-zinc-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors'
                                            placeholder='Doe'
                                        />
                                    </div>
                                </div>

                                <div className='grid md:grid-cols-2 gap-6 mb-6'>
                                    <div>
                                        <label className='block text-zinc-800 font-semibold mb-2'>Email Address</label>
                                        <input
                                            type='email'
                                            name='email'
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className='w-full px-4 py-3 border-2 border-zinc-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors'
                                            placeholder='john@example.com'
                                        />
                                    </div>
                                    <div>
                                        <label className='block text-zinc-800 font-semibold mb-2'>Phone Number</label>
                                        <input
                                            type='tel'
                                            name='phone'
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className='w-full px-4 py-3 border-2 border-zinc-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors'
                                            placeholder='+1 (555) 123-4567'
                                        />
                                    </div>
                                </div>

                                <div className='mb-6'>
                                    <label className='block text-zinc-800 font-semibold mb-2'>Street Address</label>
                                    <input
                                        type='text'
                                        name='address'
                                        value={formData.address}
                                        onChange={handleChange}
                                        required
                                        className='w-full px-4 py-3 border-2 border-zinc-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors'
                                        placeholder='123 Main Street'
                                    />
                                </div>

                                <div className='grid md:grid-cols-3 gap-6 mb-6'>
                                    <div>
                                        <label className='block text-zinc-800 font-semibold mb-2'>City</label>
                                        <input
                                            type='text'
                                            name='city'
                                            value={formData.city}
                                            onChange={handleChange}
                                            required
                                            className='w-full px-4 py-3 border-2 border-zinc-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors'
                                            placeholder='New York'
                                        />
                                    </div>
                                    <div>
                                        <label className='block text-zinc-800 font-semibold mb-2'>State</label>
                                        <input
                                            type='text'
                                            name='state'
                                            value={formData.state}
                                            onChange={handleChange}
                                            required
                                            className='w-full px-4 py-3 border-2 border-zinc-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors'
                                            placeholder='NY'
                                        />
                                    </div>
                                    <div>
                                        <label className='block text-zinc-800 font-semibold mb-2'>ZIP Code</label>
                                        <input
                                            type='text'
                                            name='zipCode'
                                            value={formData.zipCode}
                                            onChange={handleChange}
                                            required
                                            className='w-full px-4 py-3 border-2 border-zinc-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors'
                                            placeholder='10001'
                                        />
                                    </div>
                                </div>

                                <div className='mb-8'>
                                    <label className='block text-zinc-800 font-semibold mb-4 text-lg'>Payment Method</label>
                                    <div className='space-y-3'>
                                        <label className='flex items-center p-4 border-2 border-zinc-200 rounded-lg cursor-pointer hover:border-orange-500 transition-colors'>
                                            <input
                                                type='radio'
                                                name='paymentMethod'
                                                value='cash'
                                                checked={formData.paymentMethod === 'cash'}
                                                onChange={handleChange}
                                                className='w-5 h-5 text-orange-500'
                                            />
                                            <span className='ml-3 text-zinc-800 font-medium'>Cash on Delivery</span>
                                        </label>
                                        <label className='flex items-center p-4 border-2 border-zinc-200 rounded-lg cursor-pointer hover:border-orange-500 transition-colors'>
                                            <input
                                                type='radio'
                                                name='paymentMethod'
                                                value='card'
                                                checked={formData.paymentMethod === 'card'}
                                                onChange={handleChange}
                                                className='w-5 h-5 text-orange-500'
                                            />
                                            <span className='ml-3 text-zinc-800 font-medium'>Credit/Debit Card</span>
                                        </label>
                                    </div>
                                </div>

                                <button
                                    type='submit'
                                    className='w-full bg-gradient-to-b from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl'
                                >
                                    Place Order
                                </button>
                            </form>
                        </AnimatedSection>
                    </div>

                    {/* Right Side - Order Summary */}
                    <div className='md:col-span-1'>
                        <AnimatedSection animation="fade-left" delay={400}>
                            <div className='bg-white p-6 rounded-2xl shadow-xl sticky top-32'>
                                <h2 className='text-2xl font-bold text-zinc-800 mb-6'>Order Summary</h2>

                                <div className='space-y-4 mb-6 max-h-[300px] overflow-y-auto'>
                                    {cartItems.map((item) => (
                                        <div key={item.id} className='flex gap-3 pb-4 border-b border-zinc-200'>
                                            <div className='w-16 h-16 bg-zinc-100 rounded-lg overflow-hidden flex-shrink-0'>
                                                <img src={item.image} alt={item.name} className='w-full h-full object-contain' />
                                            </div>
                                            <div className='flex-1'>
                                                <h4 className='text-sm font-semibold text-zinc-800'>{item.name}</h4>
                                                <p className='text-xs text-zinc-600'>Qty: {item.quantity}</p>
                                                <p className='text-sm font-bold text-orange-500'>Rs: {(item.price * item.quantity).toFixed(2)}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className='space-y-3 mb-6'>
                                    <div className='flex justify-between text-zinc-600'>
                                        <span>Subtotal</span>
                                        <span>Rs: {getCartTotal().toFixed(2)}</span>
                                    </div>
                                    <div className='flex justify-between text-zinc-600'>
                                        <span>Delivery Fee</span>
                                        <span className='text-green-600'>Free</span>
                                    </div>
                                    <div className='flex justify-between text-zinc-600'>
                                        <span>Tax (5%)</span>
                                        <span>Rs: {(getCartTotal() * 0.05).toFixed(2)}</span>
                                    </div>
                                    <div className='border-t pt-3 flex justify-between text-xl font-bold text-zinc-800'>
                                        <span>Total</span>
                                        <span className='text-orange-500'>Rs: {(getCartTotal() * 1.05).toFixed(2)}</span>
                                    </div>
                                </div>

                                <div className='bg-orange-50 p-4 rounded-lg'>
                                    <p className='text-sm text-zinc-600 text-center'>
                                        🎉 You're saving <span className='font-bold text-orange-600'>Rs: 50</span> on this order!
                                    </p>
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Checkout
