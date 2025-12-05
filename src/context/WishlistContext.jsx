import React, { createContext, useContext, useState } from 'react'

const WishlistContext = createContext()

export const useWishlist = () => {
    const context = useContext(WishlistContext)
    if (!context) {
        throw new Error('useWishlist must be used within WishlistProvider')
    }
    return context
}

export const WishlistProvider = ({ children }) => {
    const [wishlistItems, setWishlistItems] = useState([])

    const addToWishlist = (product) => {
        setWishlistItems(prevItems => {
            const exists = prevItems.find(item => item.id === product.id)
            if (exists) {
                return prevItems
            }
            return [...prevItems, product]
        })
    }

    const removeFromWishlist = (productId) => {
        setWishlistItems(prevItems => prevItems.filter(item => item.id !== productId))
    }

    const isInWishlist = (productId) => {
        return wishlistItems.some(item => item.id === productId)
    }

    const getWishlistCount = () => {
        return wishlistItems.length
    }

    return (
        <WishlistContext.Provider
            value={{
                wishlistItems,
                addToWishlist,
                removeFromWishlist,
                isInWishlist,
                getWishlistCount
            }}
        >
            {children}
        </WishlistContext.Provider>
    )
}
