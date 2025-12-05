import React from 'react'
import Grocery from '../../assets/images/grocery.png'
import Button from '../Button/Button'
import AnimatedSection from '../AnimatedSection/AnimatedSection'

const Banner = () => {
    return (
        <section>
            <div className='min-h-screen max-w-[1400px] mx-auto px-10 flex md:flex-row flex-col items-center md:pt-25 pt-35'>
                <div className='flex-1'>
                    <AnimatedSection animation="fade-right" delay={0}>
                        <span className='bg-orange-100 text-orange-500 px-3 py-2 rounded-full text-sm inline-block'>Export Best Quality...</span>
                    </AnimatedSection>

                    <AnimatedSection animation="fade-right" delay={200}>
                        <h1 className="md:text-7xl/20 text-5xl/14 font-bold leading-tight mt-5">Tasty Orgenic <span className='text-orange-500'>Fruits</span> & <span className='text-orange-500'>Veggies</span><br />In Your City</h1>
                    </AnimatedSection>

                    <AnimatedSection animation="fade-right" delay={400}>
                        <p className='text-zinc-600 md:text-lg text-md mt-5 mb-10 max-w-[530px]'>
                            Bred for a high content of beneficial substances. Our products are all fresh and healthy.
                        </p>
                    </AnimatedSection>

                    <AnimatedSection animation="fade-right" delay={600}>
                        <Button content="Shop Now" />
                    </AnimatedSection>
                </div>

                {/* {Home Image} */}
                <div className='flex-1'>
                    <AnimatedSection animation="zoom-in" delay={400}>
                        <img src={Grocery} alt='banner img' />
                    </AnimatedSection>
                </div>
            </div>
        </section>
    )
}

export default Banner