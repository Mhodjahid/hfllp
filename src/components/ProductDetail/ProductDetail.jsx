import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FaHeart, FaCheck, FaArrowLeft } from 'react-icons/fa'
import { IoBagHandle } from 'react-icons/io5'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import ProductsList from '../ProductsList/ProductsList'

const ProductDetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const { addToCart } = useCart()
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
    const [added, setAdded] = useState(false)
    const [quantity, setQuantity] = useState(1)

    const product = ProductsList.find(p => p.id === parseInt(id))

    if (!product) {
        return (
            <div className='min-h-screen flex flex-col items-center justify-center'>
                <h2 className='text-2xl font-bold text-zinc-800 mb-4'>Product not found</h2>
                <button
                    onClick={() => navigate('/allproducts')}
                    className='bg-gradient-to-b from-orange-600 to-orange-500 text-white px-6 py-3 rounded-lg hover:scale-105 transition-all'
                >
                    Back to Products
                </button>
            </div>
        )
    }

    const inWishlist = isInWishlist(product.id)

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart({ id: product.id, image: product.image, name: product.name, price: product.price })
        }
        setAdded(true)
        setTimeout(() => setAdded(false), 2000)
    }

    const handleWishlistToggle = () => {
        if (inWishlist) {
            removeFromWishlist(product.id)
        } else {
            addToWishlist({ id: product.id, image: product.image, name: product.name, price: product.price })
        }
    }

    const relatedProducts = ProductsList.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

    return (
        <div className='min-h-screen pt-[14vh]'>
            <div className='max-w-[1400px] mx-auto px-10 py-16'>

                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className='flex items-center gap-2 text-zinc-600 hover:text-orange-500 transition-colors mb-10 group'
                >
                    <FaArrowLeft className='group-hover:-translate-x-1 transition-transform' />
                    <span>Back</span>
                </button>

                {/* Product Main Section */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-16 items-center'>

                    {/* Product Image */}
                    <div className='bg-zinc-100 rounded-2xl p-10 flex items-center justify-center h-[420px]'>
                        <img
                            src={product.image}
                            alt={product.name}
                            className='w-full h-full object-contain drop-shadow-xl'
                        />
                    </div>

                    {/* Product Info */}
                    <div>
                        <span className='bg-orange-100 text-orange-500 text-sm font-semibold px-3 py-1 rounded-full'>
                            {product.category}
                        </span>

                        <h1 className='text-4xl font-bold text-zinc-800 mt-4 mb-3'>{product.name}</h1>

                        <p className='text-3xl font-bold text-orange-500 mb-6'>Rs: {product.price.toFixed(2)}</p>

                        <p className='text-zinc-500 mb-8 leading-relaxed'>
                            Fresh and high quality {product.name.toLowerCase()} sourced directly from trusted suppliers.
                            Delivered to your doorstep with care.
                        </p>

                        {/* Quantity Selector */}
                        <div className='flex items-center gap-4 mb-8'>
                            <span className='text-zinc-700 font-medium'>Quantity:</span>
                            <div className='flex items-center border-2 border-zinc-200 rounded-lg overflow-hidden'>
                                <button
                                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                    className='px-4 py-2 text-lg font-bold text-zinc-600 hover:bg-zinc-100 transition-colors'
                                >
                                    −
                                </button>
                                <span className='px-5 py-2 text-lg font-semibold text-zinc-800'>{quantity}</span>
                                <button
                                    onClick={() => setQuantity(q => q + 1)}
                                    className='px-4 py-2 text-lg font-bold text-zinc-600 hover:bg-zinc-100 transition-colors'
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className='flex gap-4 flex-wrap'>
                            <button
                                onClick={handleAddToCart}
                                className={`flex items-center gap-2 px-8 py-3 rounded-lg text-white text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg ${added ? 'bg-green-500' : 'bg-gradient-to-b from-orange-600 to-orange-500'}`}
                            >
                                {added ? <FaCheck /> : <IoBagHandle />}
                                {added ? 'Added to Cart!' : 'Add to Cart'}
                            </button>

                            <button
                                onClick={handleWishlistToggle}
                                className={`flex items-center gap-2 px-8 py-3 rounded-lg text-lg font-semibold border-2 transition-all duration-300 hover:scale-105 ${inWishlist ? 'border-red-500 text-red-500 bg-red-50' : 'border-zinc-300 text-zinc-600 hover:border-red-400 hover:text-red-400'}`}
                            >
                                <FaHeart />
                                {inWishlist ? 'Wishlisted' : 'Wishlist'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className='mt-20'>
                        <h2 className='text-2xl font-bold text-zinc-800 mb-8'>
                            Related <span className='text-orange-500'>Products</span>
                        </h2>
                        <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
                            {relatedProducts.map(related => (
                                <div
                                    key={related.id}
                                    onClick={() => navigate(`/product/${related.id}`)}
                                    className='bg-zinc-100 p-5 rounded-xl cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1'
                                >
                                    <div className='h-36 flex items-center justify-center'>
                                        <img src={related.image} alt={related.name} className='h-full object-contain' />
                                    </div>
                                    <div className='text-center mt-3'>
                                        <h4 className='font-semibold text-zinc-800 text-sm'>{related.name}</h4>
                                        <p className='text-orange-500 font-bold mt-1'>Rs: {related.price.toFixed(2)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ProductDetail
