import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgAll from '../../assets/images/fruits-banner.jpg'

const AllProducts = () => {
    return (
        <div>
            <CategoryPage title="All Products" bgImage={BgAll} />
        </div>
    )
}

export default AllProducts