import React from 'react'
import Heading from '../Heading/Heading'
import { TbCircleNumber1Filled, TbCircleNumber2Filled, TbCircleNumber3Filled, TbCircleNumber4Filled } from "react-icons/tb";
import { PiFactory, PiPlant } from "react-icons/pi";
import { SlBadge } from "react-icons/sl";
import { BsTruck } from "react-icons/bs";
import AnimatedSection from '../AnimatedSection/AnimatedSection'

const Process = () => {
    const randerSteps = steps.map((item, index) => {
        return (
            <div className={`flex-1 basis-[300px] ${item.id === 2 ? 'md:-mt-80' : item.id === 4 ? 'md:-mt-80' : item.id === 3 ? 'md:mt-20' : ''}`} key={item.id}>
                <AnimatedSection animation="fade-up" delay={index * 200}>
                    <span className='flex justify-center items-center rounded-full mx-auto w-18 h-18 text-8xl bg-zinc-800 text-white outline-[3px] outline-offset-7 outline-zinc-800 outline-dashed'>{item.number}</span>
                    <div className='flex items-center gap-x-5 mt-10'>
                        <span className='flex justify-center items-center text-3xl bg-gradient-to-b from-orange-400 to-orange-500 text-white w-15 h-15 rounded-full flex-shrink-0'>{item.icon}</span>
                        <div className='flex-1'>
                            <h4 className='text-zinc-800 text-2xl font-bold'>{item.title}</h4>
                            <p className='text-zinc-600 mt-2'>{item.para}</p>
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        )
    })

    return (
        <section>
            <div className='max-w-[1400px] mx-auto px-10 py-20'>
                <AnimatedSection animation="fade-right">
                    <div className='w-fit mr-auto'>
                        <Heading highlight="Our" heading="Process" />
                    </div>
                </AnimatedSection>
                <div className='flex flex-wrap gap-y-17 gap-x-8 items-center justify-center md:mt-20 mt-10 md:pt-50'>
                    {randerSteps}
                </div>
            </div>
        </section>
    )
}

export default Process

const steps = [
    {
        id: 1,
        number: <TbCircleNumber1Filled />,
        title: `Sourcing`,
        para: `It is a log established fact that a reader`,
        icon: <PiPlant />,

    },
    {
        id: 2,
        number: <TbCircleNumber2Filled />,
        title: `Manufacturing`,
        para: `It is a log established fact that a reader`,
        icon: <PiFactory />,

    },
    {
        id: 3,
        number: <TbCircleNumber3Filled />,
        title: `Quality Control`,
        para: `It is a log established fact that a reader`,
        icon: <SlBadge />,

    },
    {
        id: 4,
        number: <TbCircleNumber4Filled />,
        title: `Logistice`,
        para: `It is a log established fact that a reader`,
        icon: <BsTruck />,

    },
]
