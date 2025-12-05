import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgSeaFood from '../../assets/images/seafood-banner.jpg'

const SeaFood = () => {
    return (
        <div>
            <CategoryPage title="Meat & Seafood" bgImage={BgSeaFood} categories={['Meat', 'Seafood']} />
        </div>
    )
}

export default SeaFood