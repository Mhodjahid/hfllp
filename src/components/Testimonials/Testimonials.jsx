import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Heading from '../Heading/Heading'
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Customer1 from '../../assets/images/customer1.jpg'
import Customer2 from '../../assets/images/customer2.jpg'
import Customer3 from '../../assets/images/customer3.jpg'
import Customer4 from '../../assets/images/customer4.jpg'
import Customer5 from '../../assets/images/customer5.jpg'
import { MdOutlineStarPurple500 } from "react-icons/md";
import AnimatedSection from '../AnimatedSection/AnimatedSection'



const Testimonials = () => {

    const [reviews, setReviews] = React.useState(review)
    const [index, setIndex] = React.useState(0)

    return (
        <section>
            <div className='max-w-[1400px] mx-auto px-10 py-20'>
                <AnimatedSection animation="fade-up">
                    <Heading highlight="Customers" heading="Saying" />
                </AnimatedSection>

                <AnimatedSection animation="fade-left" delay={200}>
                    <div className='flex justify-end py-5 gap-x-5 mt-5'>
                        <button className='custom-prev text-2xl rounded-lg flex justify-center items-center w-11 h-11 bg-orange-600 text-white hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 cursor-pointer'>
                            <IoIosArrowBack />
                        </button>

                        <button className='custom-next text-2xl rounded-lg flex justify-center items-center w-11 h-11 bg-orange-600 text-white hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 cursor-pointer'>
                            <IoIosArrowForward />
                        </button>
                    </div>
                </AnimatedSection>

                <AnimatedSection animation="fade-up" delay={400}>
                    <Swiper
                        navigation={{
                            nextEl: '.custom-next',
                            prevEl: '.custom-prev',

                        }}
                        loop={true}
                        breakpoints={{
                            640: { slidesPerView: 1, spaceBetween: 20, },
                            768: { slidesPerView: 2, spaceBetween: 20, },
                            1024: { slidesPerView: 3, spaceBetween: 20, },
                        }}
                        modules={[Navigation]} className="mySwiper">
                        {
                            reviews.map(item => {
                                return (
                                    <SwiperSlide className='bg-zinc-100 rounded-xl p-8'>
                                        <div className='flex gap-5 items-center'>
                                            <div className='w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500 outline-offset-4 overflow-hidden'>
                                                <img src={item.image} className='w-full h-full' />
                                            </div>
                                            <div>
                                                <h5 className='text-zinc-800 text-2xl font-bold'>{item.name}</h5>
                                                <p className='text-zinc-600 text-xl'>{item.profession}</p>
                                                <span className='flex gap-1 mt-2 text-xl text-yellow-400'>
                                                    {
                                                        [Array.from({ length: item.rating }, (_, index) => (
                                                            <MdOutlineStarPurple500 />
                                                        ))]
                                                    }
                                                </span>
                                            </div>
                                        </div>

                                        <div className='mt-10 min-h-[15vh]'>
                                            <p className='text-zinc-600'>{item.para}</p>
                                        </div>
                                    </SwiperSlide>
                                )

                            })
                        }

                    </Swiper>
                </AnimatedSection>

            </div>
        </section >
    )
}

export default Testimonials

const review = [
    {
        id: 1,
        name: 'Emily Johnson',
        profession: 'Food Blogger',
        rating: 3,
        para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis maiores ipsa ratione laboriosam, dicta voluptatem eius voluptatibus quae veritatis minima consequuntur odio laudantium.',
        image: Customer1,
    },
    {
        id: 2,
        name: 'David Smith',
        profession: 'Chef',
        rating: 4,
        para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis maiores ipsa ratione laboriosam, dicta voluptatem eius voluptatibus quae veritatis minima consequuntur odio laudantium.',
        image: Customer2,
    },
    {
        id: 3,
        name: 'Aliya Zehra',
        profession: 'Model',
        rating: 3,
        para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis maiores ipsa ratione laboriosam, dicta voluptatem eius voluptatibus quae veritatis minima consequuntur odio laudantium.',
        image: Customer3,
    },
    {
        id: 4,
        name: 'Carlos Mendes',
        profession: 'Fitness Coach',
        rating: 5,
        para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis maiores ipsa ratione laboriosam, dicta voluptatem eius voluptatibus quae veritatis minima consequuntur odio laudantium.',
        image: Customer4,
    },
    {
        id: 5,
        name: 'Natcha Phongchai',
        profession: 'Nutritionist',
        rating: 3,
        para: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis maiores ipsa ratione laboriosam, dicta voluptatem eius voluptatibus quae veritatis minima consequuntur odio laudantium.',
        image: Customer5,
    },

]