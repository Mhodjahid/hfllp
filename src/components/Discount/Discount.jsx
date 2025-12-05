import React from 'react'
import Button from '../Button/Button'
import FreshFruits from '../../assets/images/fresh-fruits.png';
import AnimatedSection from '../AnimatedSection/AnimatedSection'

const Discount = () => {
    return (
        <section className="bg-zinc-100 bg-contain bg-right bg-no-repeat" style={{ backgroundImage: `url(${FreshFruits})` }}>
            <div className='md:bg-transparent bg-zince-100 flex md:flex-row flex-col max-w-[1400px] mx-auto px-10 py-10'>
                <div className='md:self-center'>
                    <AnimatedSection animation="fade-right">
                        <span className='md:text-9xl text-6xl text-orange-500 font-bold transform md:-rotate-90 h-fit inline-block'>20%</span>
                    </AnimatedSection>
                </div>
                <div className='max-w-[700px]'>
                    <AnimatedSection animation="fade-left" delay={200}>
                        <h3 className='md:text-7xl text-4xl text-zinc-800 font-bold mt-2'>first Order Discount!</h3>
                    </AnimatedSection>
                    <AnimatedSection animation="fade-left" delay={400}>
                        <p className='text-zinc-600 my-6'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quod, minima impedit est asperiores minus velit? Impedit labore debitis quibusdam laborum harum, corporis soluta reiciendis sint, rem, dolorum quis consequatur repellat?</p>
                    </AnimatedSection>
                    <AnimatedSection animation="fade-left" delay={600}>
                        <Button content="Get a Discount" />
                    </AnimatedSection>
                </div>
            </div>
        </section>
    )
}

export default Discount