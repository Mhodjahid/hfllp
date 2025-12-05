import React from 'react'
import { useCart } from '../../context/CartContext'
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import AnimatedSection from '../AnimatedSection/AnimatedSection'

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart()

    if (cartItems.length === 0) {
        return (
            <div className='min-h-screen flex items-center justify-center pt-40'>
                <AnimatedSection animation="fade-up">
                    <div className='text-center'>
                        <h2 className='text-4xl font-bold text-zinc-800 mb-5'>Your Cart is Empty</h2>
                        <p className='text-zinc-600 mb-8'>Add some products to get started!</p>
                        <Link to="/" className='bg-gradient-to-b from-orange-600 to-orange-500 text-white px-8 py-3 rounded-lg text-lg hover:scale-105 transition-all duration-300 ease-in-out hover:shadow-lg inline-block'>
                            Continue Shopping
                        </Link>
                    </div>
                </AnimatedSection>
            </div>
        )
    }

    return (
        <div className='min-h-screen pt-40 pb-20'>
            <div className='max-w-[1400px] mx-auto px-10'>
                <AnimatedSection animation="fade-down">
                    <div className='flex justify-between items-center mb-10'>
                        <h1 className='text-4xl font-bold text-zinc-800'>Added Items</h1>
                        <button
                            onClick={clearCart}
                            className='text-red-600 hover:text-red-700 font-semibold flex items-center gap-2'
                        >
                            <FaTrash /> Clear Cart
                        </button>
                    </div>
                </AnimatedSection>

                <div className='grid md:grid-cols-3 gap-10'>
                    {/* Cart Items */}
                    <div className='md:col-span-2 space-y-5'>
                        {cartItems.map((item, index) => (
                            <AnimatedSection animation="fade-right" delay={index * 100} key={item.id}>
                                <div className='bg-white p-5 rounded-xl shadow-md flex gap-5 items-center'>
                                    {/* Product Image */}
                                    <div className='w-24 h-24 bg-zinc-100 rounded-lg overflow-hidden flex-shrink-0'>
                                        <img src={item.image} alt={item.name} className='w-full h-full object-contain' />
                                    </div>

                                    {/* Product Details */}
                                    <div className='flex-1'>
                                        <h3 className='text-xl font-semibold text-zinc-800'>{item.name}</h3>
                                        <p className='text-orange-500 font-bold text-lg mt-1'>Rs: {item.price.toFixed(2)}</p>

                                        {/* Quantity Controls */}
                                        <div className='flex items-center gap-3 mt-3'>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className='bg-zinc-200 hover:bg-zinc-300 text-zinc-800 w-8 h-8 rounded-full flex items-center justify-center transition-colors'
                                            >
                                                <FaMinus size={12} />
                                            </button>
                                            <span className='text-lg font-semibold w-8 text-center'>{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className='bg-orange-500 hover:bg-orange-600 text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors'
                                            >
                                                <FaPlus size={12} />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Subtotal & Remove */}
                                    <div className='text-right'>
                                        <p className='text-xl font-bold text-zinc-800 mb-3'>
                                            Rs: {(item.price * item.quantity).toFixed(2)}
                                        </p>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className='text-red-600 hover:text-red-700 transition-colors'
                                        >
                                            <FaTrash size={18} />
                                        </button>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>

                    {/* Cart Summary */}
                    <div className='md:col-span-1'>
                        <AnimatedSection animation="fade-left" delay={200}>
                            <div className='bg-white p-6 rounded-xl shadow-md sticky top-30'>
                                <h2 className='text-2xl font-bold text-zinc-800 mb-5'>Order Summary</h2>

                                <div className='space-y-3 mb-5'>
                                    <div className='flex justify-between text-zinc-600'>
                                        <span>Subtotal</span>
                                        <span>Rs: {getCartTotal().toFixed(2)}</span>
                                    </div>
                                    <div className='flex justify-between text-zinc-600'>
                                        <span>Shipping</span>
                                        <span className='text-green-600'>Free</span>
                                    </div>
                                    <div className='border-t pt-3 flex justify-between text-xl font-bold text-zinc-800'>
                                        <span>Total</span>
                                        <span className='text-orange-500'>Rs: {getCartTotal().toFixed(2)}</span>
                                    </div>
                                </div>

                                <Link to="/checkout" className='block w-full bg-gradient-to-b from-orange-600 to-orange-500 text-white py-3 rounded-lg text-lg font-semibold hover:scale-105 transition-all duration-300 ease-in-out hover:shadow-lg mb-3 text-center'>
                                    Proceed to Checkout
                                </Link>

                                <Link to="/" className='block text-center text-orange-500 hover:text-orange-600 font-semibold'>
                                    Continue Shopping
                                </Link>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart
