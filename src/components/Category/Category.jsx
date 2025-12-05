import React from 'react'
import Heading from '../Heading/Heading'
import FruitsCat from '../../assets/images/fruits-Veggies.png'
import SeaFoodCat from '../../assets/images/meat-seafood.png'
import DairyCat from '../../assets/images/dairy-eggs.png'
import { Link } from 'react-router-dom'
import AnimatedSection from '../AnimatedSection/AnimatedSection'


const Category = () => {

    const renderCards = category.map((card, index) => {
        return (
            <div className='flex-1 basis-[280px] max-w-[350px]' key={card.id}>
                <AnimatedSection animation="fade-up" delay={index * 200}>
                    <div className='bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden'>
                        {/* Card Image */}
                        <div className='w-full h-[24vh] relative bg-gradient-to-b from-orange-50 to-white p-4 flex items-end justify-center pb-0'>
                            <img src={card.image} className='w-full h-full object-contain' />
                        </div>

                        {/* Card Details */}
                        <div className='p-6 pt-4'>
                            <h3 className='text-zinc-800 text-2xl font-bold mb-3'>{card.title}</h3>
                            <p className='text-zinc-600 mb-6 text-sm leading-relaxed'>{card.discription}</p>
                            <div className='flex justify-center'>
                                <Link to={card.path} className='bg-gradient-to-b from-orange-600 to-orange-500 text-white px-8 py-2.5 rounded-lg text-base hover:scale-105 transition-all duration-300 ease-in-out hover:shadow-lg cursor-pointer inline-block'>See All</Link>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        )
    })

    return (
        <section>
            <div className='max-w[1400px] mx-auto px-10 py-20'>
                <AnimatedSection animation="fade-up">
                    <Heading highlight="Shop" heading="by category" />
                </AnimatedSection>

                {/* Category Items */}

                <div className='flex flex-wrap gap-8 md:mt-15 justify-center'>
                    {renderCards}
                </div>
            </div>
        </section>
    )
}

export default Category


const category = [
    {
        id: 1,
        title: 'Fruits & Veggies',
        discription: 'Fresh, oranic produce sourced daily from local farms.',
        image: FruitsCat,
        path: '/fruits'
    },

    {
        id: 2,
        title: 'Meat & SeaFood',
        discription: 'Fresh, oranic produce sourced daily from local farms.',
        image: SeaFoodCat,
        path: '/seafood'
    },

    {
        id: 3,
        title: 'Dairy & Eggs',
        discription: 'Fresh, oranic produce sourced daily from local farms.',
        image: DairyCat,
        path: '/dairy'
    },
]