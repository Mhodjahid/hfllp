import React from 'react'
import { IoIosArrowForward } from "react-icons/io";

const Footer = () => {
    return (
        <footer className='bg-zinc-100 py-16'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 max-w-[1400px] mx-auto px-10'>
                {/* Logo & Description */}
                <div>
                    <a href="/" className='text-3xl font-bold'>
                        H<span className='text-orange-500 uppercase'>F</span>L<span className='text-orange-500 uppercase'>L</span>P
                    </a>
                    <p className='text-zinc-600 mt-6'>
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dicta dolor officia, adipisci sed at maiores aliquid explicabo eum minus blanditiis dolore numquam.
                    </p>
                    <p className='text-zinc-800 mt-6 font-semibold'>
                        May 15, 2026 &copy; Highland Feast LLP Active Limited Liability Partnership Firm Incorporated.
                    </p>
                </div>

                {/* Company Links */}
                <div className='md:pl-8'>
                    <h5 className='text-zinc-800 text-2xl font-bold mb-6'>Company</h5>
                    <ul className='space-y-4'>
                        <li>
                            <a href="/" className='text-zinc-600 hover:text-orange-500 transition-colors'>Home</a>
                        </li>
                        <li>
                            <a href="/" className='text-zinc-600 hover:text-orange-500 transition-colors'>About</a>
                        </li>
                        <li>
                            <a href="/" className='text-zinc-600 hover:text-orange-500 transition-colors'>Contact</a>
                        </li>
                        <li>
                            <a href="/" className='text-zinc-600 hover:text-orange-500 transition-colors'>FAQ'S</a>
                        </li>
                    </ul>
                </div>

                {/* Support Links */}
                <div>
                    <h5 className='text-zinc-800 text-2xl font-bold mb-6'>Support</h5>
                    <ul className='space-y-4'>
                        <li>
                            <a href="/" className='text-zinc-600 hover:text-orange-500 transition-colors'>Support Center</a>
                        </li>
                        <li>
                            <a href="/" className='text-zinc-600 hover:text-orange-500 transition-colors'>Feedback</a>
                        </li>
                        <li>
                            <a href="/" className='text-zinc-600 hover:text-orange-500 transition-colors'>Blogs</a>
                        </li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h5 className='text-zinc-800 text-2xl font-bold mb-6'>Stay Connected</h5>
                    <p className='text-zinc-600 mb-6'>
                        Questions or Feedback?<br />
                        we'd love to hear from you.
                    </p>
                    <div className='flex items-center gap-2 p-1.5 bg-white rounded-lg shadow-sm'>
                        <input
                            type='email'
                            name="email"
                            id="email"
                            autoComplete='off'
                            placeholder='Enter Your Email'
                            className='h-10 px-3 flex-1 focus:outline-none bg-transparent text-zinc-800 text-sm'
                        />
                        <button className='bg-gradient-to-b from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 p-2.5 rounded-md text-white text-lg transition-all duration-300 hover:scale-105 flex items-center justify-center min-w-[40px] h-10'>
                            <IoIosArrowForward />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
