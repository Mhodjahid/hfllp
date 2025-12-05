import React from 'react'
import { useWishlist } from '../../context/WishlistContext'
import { Link } from 'react-router-dom'
import Card from '../Cards/Card'
import AnimatedSection from '../AnimatedSection/AnimatedSection'

const Wishlist = () => {
    const { wishlistItems } = useWishlist()

    if (wishlistItems.length === 0) {
        return (
            <div className='min-h-screen flex items-center justify-center pt-40'>
                <AnimatedSection animation="fade-up">
                    <div className='text-center'>
                        <h2 className='text-4xl font-bold text-zinc-800 mb-5'>Your Wishlist is Empty</h2>
                        <p className='text-zinc-600 mb-8'>Add products you love to your wishlist!</p>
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
                    <div className='mb-10'>
                        <h1 className='text-4xl font-bold text-zinc-800'>My Wishlist</h1>
                        <p className='text-zinc-600 mt-2'>
                            {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} in your wishlist
                        </p>
                    </div>
                </AnimatedSection>

                <div className='grid grid-cols-1 md:grid-cols-4 gap-10'>
                    {wishlistItems.map((item, index) => (
                        <AnimatedSection animation="zoom-in" delay={index * 100} key={item.id}>
                            <Card
                                id={item.id}
                                image={item.image}
                                name={item.name}
                                price={item.price}
                            />
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Wishlist
