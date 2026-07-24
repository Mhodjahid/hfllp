import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgDairy from '../../assets/images/fruits-banner.jpg'

const Dairy = () => {
    return (
        <div>
            <CategoryPage title="Dairy & Eggs" bgImage={BgDairy} categories={`Dairy`} />
        </div>
    )
}

export default Dairy