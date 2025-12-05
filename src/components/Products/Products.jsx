import React from 'react'
import { Link } from 'react-router-dom'
import Heading from '../Heading/Heading'
import ProductsList from '../ProductsList/ProductsList'
import Card from '../Cards/Card'
import AnimatedSection from '../AnimatedSection/AnimatedSection'


const Products = () => {
    const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'Seafood']
    const [activeTab, setActiveTab] = React.useState('All')

    let filteredItems = activeTab === 'All' ? ProductsList : ProductsList.filter(item => item.category === activeTab)


    const renderCards = filteredItems.slice(0, 8).map((product, index) => {

        return (
            <AnimatedSection animation="zoom-in" delay={index * 100} key={index}>
                <Card id={product.id} image={product.image} name={product.name} price={product.price} />
            </AnimatedSection>
        )
    })


    return (
        <section>
            <div className='max-w-[1400px] mx-auto px-10 py-20'>
                <AnimatedSection animation="fade-up">
                    <Heading highlight="Our" heading="Products" />
                </AnimatedSection>

                {/* Tabs */}
                <AnimatedSection animation="fade-up" delay={200}>
                    <div className='flex flex-wrap gap-5 justify-center mt-10'>
                        {categories.map(category => {
                            return (
                                <button key={category} className={`px-5 py-2 text-lg cursor-pointer ${activeTab === category ? 'bg-gradient-to-b from-orange-400 to-orange-500 text-white' : 'bg-zinc-100 text-zinc-800'}`} onClick={() => setActiveTab(category)}>
                                    {category}
                                </button>
                            )
                        })}
                    </div>
                </AnimatedSection>

                {/* Productlisting */}
                <div className='grid grid-cols-1 md:grid-cols-4 gap-10 mt-20'>
                    {renderCards}
                </div>

                <AnimatedSection animation="fade-up" delay={400}>
                    <div className='mt-15 mx-auto w-fit'>
                        <Link to="/allproducts" className='bg-gradient-to-b from-orange-600 to-orange-500 text-white px-6 py-3 rounded-lg text-lg hover:scale-105 transition-all duration-300 ease-in-out hover:shadow-lg cursor-pointer mt-5 inline-block'>View All</Link>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    )
}

export default Products

