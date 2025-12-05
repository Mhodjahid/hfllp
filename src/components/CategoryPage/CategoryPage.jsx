import React from 'react'
import InternalBanner from '../InternalBanner/InternalBanner'
import ProductsList from '../ProductsList/ProductsList'
import Cards from '../Cards/Card'

const CategoryPage = ({ title, bgImage, categories }) => {

    let filteredItems = ProductsList

    if (categories) {
        // If categories is a string, convert to array
        const categoryArray = Array.isArray(categories) ? categories : [categories]

        // Filter based on categories
        if (!categoryArray.includes('All')) {
            filteredItems = ProductsList.filter((item) => categoryArray.includes(item.category))
        }
    }

    const renderProduct = filteredItems.map((product, index) => {
        return (
            <Cards key={index} id={product.id} image={product.image} name={product.name} price={product.price} />
        )
    })

    return (
        <div>
            <InternalBanner title={title} bgImage={bgImage} />
            <div className='grid grid-cols-1 md:grid-cols-4 gap-9 py-20 max-w-[1400px] mx-auto px-10'>
                {renderProduct}
            </div>
        </div>
    )
}

export default CategoryPage