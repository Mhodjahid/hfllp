import React from 'react'

const InternalBanner = ({ title, bgImage }) => {
    return (
        <div className='h-[50vh] mt-40 flex justify-center items-center bg-cover bg-center relative' style={{ backgroundImage: `url(${bgImage})` }}>
            <h2 className='text-5xl text-zinc-800 bg-white p-5 rounded-xl font-bold text-center z-10'>{title}</h2>
            <div className='bg-black/20 absolute inset-0'></div>
        </div>
    )
}

export default InternalBanner