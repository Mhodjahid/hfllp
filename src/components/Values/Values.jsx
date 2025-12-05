import React from 'react'
import Heading from '../Heading/Heading'
import { FaHeart, FaLeaf, FaShieldAlt } from "react-icons/fa";
import { FaSeedling } from 'react-icons/fa6';
import Basket from '../../assets/images/basket-full-vegetables.png'
import AnimatedSection from '../AnimatedSection/AnimatedSection'

const Values = () => {

    const LeftValues = value.slice(0, 2).map((item, index) => {
        return (
            <AnimatedSection animation="fade-right" delay={index * 200} key={item.id}>
                <div className='flex md:flex-row-reverse items-center gap-7'>
                    <div>
                        <span className='flex justify-center items-center text-3xl p-2 rounded-full bg-orange-500 text-white gradient-to-b from-orange-600 to-orange-500'>{item.icon}</span>
                    </div>
                    <div className='md:text-left ml-5'>
                        <h3 className='text-zinc-800 text-3xl font-bold'>{item.title}</h3>
                        <p className='text-zinc-600 mt-5 mb-9'>{item.description}</p>
                    </div>
                </div>
            </AnimatedSection>
        )
    })


    const RightValues = value.slice(2).map((item, index) => {
        return (
            <AnimatedSection animation="fade-left" delay={index * 200} key={item.id}>
                <div className='flex items-center gap-7'>
                    <div>
                        <span className='flex justify-center items-center text-3xl p-2 rounded-full bg-orange-500 text-white gradient-to-b from-orange-600 to-orange-500'>{item.icon}</span>
                    </div>
                    <div>
                        <h3 className='text-zinc-800 text-3xl font-bold'>{item.title}</h3>
                        <p className='text-zinc-600 mt-5 mb-9'>{item.description}</p>
                    </div>
                </div>
            </AnimatedSection>
        )
    })

    return (
        <section>
            <div className='max-w-[1400px] mx-auto px-10 py-20'>
                <AnimatedSection animation="fade-up">
                    <Heading highlight="Our" heading="Values" />
                </AnimatedSection>
                <div className='flex md:flex-row flex-col gap-15 md:gap-5 mt-15'>
                    {/* Left Value */}

                    <div className='md:min-h-100 gap-15 flex flex-col justify-between'>
                        {LeftValues}
                    </div>

                    <div className='md:flex w-1/2 hidden items-center justify-center'>
                        <AnimatedSection animation="zoom-in" delay={300}>
                            <img src={Basket} alt='' />
                        </AnimatedSection>
                    </div>

                    {/* Right Value Items */}
                    <div className='md:min-h-100 gap-15 flex flex-col justify-between'>
                        {RightValues}
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Values


const value = [
    {
        id: 1,
        title: 'Trust',
        description: 'We prioritize quality in every aspect of our business, from sourcing to delivery, ensuring our customers receive the best products.',
        icon: <FaHeart />
    },
    {
        id: 2,
        title: 'Always Fresh',
        description: 'We are committed to sustainable practices that minimize our environmental impact and promote a healthier planet.',
        icon: <FaLeaf />
    },
    {
        id: 3,
        title: 'Food Safety',
        description: 'Our customers are at the heart of everything we do, and we strive to exceed their expectations with exceptional service.',
        icon: <FaShieldAlt />
    },
    {
        id: 4,
        title: '100% Organic',
        description: 'Our customers are at the heart of everything we do, and we strive to exceed their expectations with exceptional service.',
        icon: <FaSeedling />
    },
]
