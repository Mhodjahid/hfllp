import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaHeart, FaPlus, FaCheck } from 'react-icons/fa'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'

const Card = ({ id, image, name, price }) => {
    const { addToCart } = useCart()
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
    const [added, setAdded] = useState(false)
    const inWishlist = isInWishlist(id)

    const handleAddToCart = () => {
        addToCart({ id, image, name, price })
        setAdded(true)
        setTimeout(() => setAdded(false), 2000)
    }

    const handleWishlistToggle = () => {
        if (inWishlist) {
            removeFromWishlist(id)
        } else {
            addToWishlist({ id, image, name, price })
        }
    }

    return (
        <div className='bg-zinc-100 p-5 rounded-xl'>
            {/* Card Icons */}
            <div className='flex justify-between'>
                <button
                    onClick={handleWishlistToggle}
                    className={`text-2xl ${inWishlist ? 'text-red-500' : 'text-zinc-300'} hover:text-red-500 transition-colors`}
                >
                    <FaHeart />
                </button>
                <button
                    onClick={handleAddToCart}
                    className={`${added ? 'bg-green-600' : 'bg-gradient-to-b from-orange-600 to-orange-500'} text-white text-1xl px-4 py-3 rounded-lg hover:scale-110 transition-all duration-300`}
                >
                    {added ? <FaCheck /> : <FaPlus />}
                </button>
            </div>

            {/* Card Image */}
            <div className='w-full h-50'>
                <img src={image} alt='fp-img' className='w-full h-full max-auto object-contain' />
            </div>

            {/* Card Content */}
            <div className='text-center mt-5'>
                <h3 className='text-1xl font-semibold'>{name}</h3>
                <p className='text-1xl font-bold mt-4 mb-3'>Rs: {price.toFixed(2)}</p>
                <Link to={`/product/${id}`} className='bg-gradient-to-b from-orange-600 to-orange-500 text-white px-6 py-3 rounded-lg text-lg hover:scale-105 transition-all duration-300 ease-in-out hover:shadow-lg cursor-pointer inline-block'>Shop Now</Link>
            </div>
        </div >
    )
}

export default Card