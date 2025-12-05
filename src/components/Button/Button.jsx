import React from 'react'


const Button = (props) => {
    return (
        <button className='bg-gradient-to-b from-orange-600 to-orange-500 text-white px-6 py-3 rounded-lg text-lg hover:scale-105 transition-all duration-300 ease-in-outhover:shadow-lg cursor-pointer mt-5'>
            {props.content}
        </button>
    )
}

export default Button