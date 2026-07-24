import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { IoIosHeart } from "react-icons/io";
import { IoBagHandle } from "react-icons/io5";
import { IoSearchSharp } from "react-icons/io5";
import { IoMenuSharp } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { useEffect } from 'react';
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import ProductsList from '../ProductsList/ProductsList'
import Logo from '../../logo/hfllp.png'

const Navbar = () => {
    const navigate = useNavigate()
    const { getCartCount } = useCart()
    const { getWishlistCount } = useWishlist()
    const [showMenu, setShowMenu] = React.useState(false);
    const [isScrolled, setIsScrolled] = React.useState(false);
    const [searchQuery, setSearchQuery] = React.useState('');
    const [showSuggestions, setShowSuggestions] = React.useState(false);
    const [filteredProducts, setFilteredProducts] = React.useState([]);

    const handleSearchChange = (e) => {
        const query = e.target.value
        setSearchQuery(query)

        if (query.trim().length > 0) {
            const filtered = ProductsList.filter(product =>
                product.name.toLowerCase().includes(query.toLowerCase()) ||
                product.category.toLowerCase().includes(query.toLowerCase())
            ).slice(0, 5)
            setFilteredProducts(filtered)
            setShowSuggestions(true)
        } else {
            setShowSuggestions(false)
        }
    }

    const handleSearch = (e) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
            setSearchQuery('')
            setShowSuggestions(false)
        }
    }

    const handleSuggestionClick = (productName) => {
        setSearchQuery(productName)
        navigate(`/search?q=${encodeURIComponent(productName)}`)
        setSearchQuery('')
        setShowSuggestions(false)
    }
    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            if (scrollTop > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const toggleMenu = () => {
        setShowMenu(!showMenu);
    }

    return (
        <header className={`bg-white fixed top-0 right-0 left-0 z-50 ${isScrolled ? `drop-shadow-[0_4px_25px_rgba(0,0,0,.5)]` : ''}`}>
            <nav className='max-w-[1400px] mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center p-4'>
                <Link to='/' className='flex items-center'>
                    <img src={Logo} alt='HFLLP Logo' className='h-24 w-52 object-contain' />
                </Link>
                {/* Desktop Menu */}
                <ul className='md:flex item-center capital-letter gap-x-15 hidden'>
                    <li>
                        <NavLink to='/' end className={({ isActive }) => `tracking-wide transition-colors ${isActive ? 'text-orange-500' : 'text-zinc-800 hover:text-orange-500'}`}>Home</NavLink>
                    </li>
                    <li>
                        <NavLink to='/about' className={({ isActive }) => `tracking-wide transition-colors ${isActive ? 'text-orange-500' : 'text-zinc-800 hover:text-orange-500'}`}>About Us</NavLink>
                    </li>
                    <li>
                        <NavLink to='/contact' className={({ isActive }) => `tracking-wide transition-colors ${isActive ? 'text-orange-500' : 'text-zinc-800 hover:text-orange-500'}`}>Contact Us</NavLink>
                    </li>
                    <li>
                        <NavLink to='/allproducts' className={({ isActive }) => `tracking-wide transition-colors ${isActive ? 'text-orange-500' : 'text-zinc-800 hover:text-orange-500'}`}>Products</NavLink>
                    </li>
                </ul>

                {/* search bar */}

                <div className='flex items-center gap-x-5'>
                    {/* Input filed */}
                    <div className='relative md:block hidden'>
                        <form onSubmit={handleSearch} className='flex p-1 border-2 border-orange-500 rounded-full w-[350px]'>
                            <input
                                type='text'
                                value={searchQuery}
                                onChange={handleSearchChange}
                                onFocus={() => searchQuery && setShowSuggestions(true)}
                                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                                placeholder='Search Items...'
                                autoCapitalize='off'
                                className='flex-1 h-[38px] px-4 focus:outline-none rounded-l-full text-sm'
                            />
                            <button type='submit' className='justify-center items-center bg-gradient-to-b from-orange-600 to-orange-500 text-white w-[38px] h-[38px] flex rounded-full text-lg hover:from-orange-700 hover:to-orange-600 transition-all'>
                                <IoSearchSharp />
                            </button>
                        </form>

                        {/* Search Suggestions Dropdown */}
                        {showSuggestions && filteredProducts.length > 0 && (
                            <div className='absolute top-full mt-2 w-full bg-white rounded-xl shadow-2xl overflow-hidden z-50'>
                                {filteredProducts.map((product) => (
                                    <div
                                        key={product.id}
                                        onClick={() => handleSuggestionClick(product.name)}
                                        className='flex items-center gap-3 p-3 hover:bg-orange-50 transition-colors cursor-pointer border-b border-zinc-100 last:border-0'
                                    >
                                        <div className='w-12 h-12 bg-zinc-100 rounded-lg overflow-hidden flex-shrink-0'>
                                            <img src={product.image} alt={product.name} className='w-full h-full object-contain' />
                                        </div>
                                        <div className='flex-1'>
                                            <p className='text-sm font-semibold text-zinc-800'>{product.name}</p>
                                            <p className='text-xs text-zinc-500'>{product.category}</p>
                                        </div>
                                        <p className='text-sm font-bold text-orange-500'>Rs: {product.price.toFixed(2)}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <Link to='/wishlist' className='text-zinc-800 text-2xl hover:text-orange-500 transition-colors relative'>
                        <IoIosHeart />
                        {getWishlistCount() > 0 && (
                            <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold'>
                                {getWishlistCount()}
                            </span>
                        )}
                    </Link>

                    <Link to='/cart' className='text-zinc-800 text-2xl hover:text-orange-500 transition-colors relative'>
                        <IoBagHandle />
                        {getCartCount() > 0 && (
                            <span className='absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold'>
                                {getCartCount()}
                            </span>
                        )}
                    </Link>

                    {/* Hamburger icon Menu */}
                    <a href="#" className='text-zinc-800 text-3xl md:hidden' onClick={toggleMenu}>
                        {showMenu ? <RxCross2 /> : <IoMenuSharp />}
                    </a>
                </div>


                {/* Mobile Menu for Responsive */}

                <ul className={`flex flex-col gap-y-12 bg-orange-500/15 backdrop-blur-xl rounded-xl p-10 item-center capital-letter shadow-xl gap-x-15 md:hidden absolute top-30 -left-full transform -translate-x-1/2 ${showMenu ? 'left-1/2 transition-all duration-500 ease-in-out' : '-left-full'}`}>
                    <li>
                        <NavLink to='/' end className={({ isActive }) => `tracking-wide transition-colors ${isActive ? 'text-orange-500' : 'text-zinc-800 hover:text-orange-500'}`} onClick={toggleMenu}>Home</NavLink>
                    </li>
                    <li>
                        <NavLink to='/about' className={({ isActive }) => `tracking-wide transition-colors ${isActive ? 'text-orange-500' : 'text-zinc-800 hover:text-orange-500'}`} onClick={toggleMenu}>About Us</NavLink>
                    </li>
                    <li>
                        <NavLink to='/contact' className={({ isActive }) => `tracking-wide transition-colors ${isActive ? 'text-orange-500' : 'text-zinc-800 hover:text-orange-500'}`} onClick={toggleMenu}>Contact Us</NavLink>
                    </li>
                    <li>
                        <NavLink to='/allproducts' className={({ isActive }) => `tracking-wide transition-colors ${isActive ? 'text-orange-500' : 'text-zinc-800 hover:text-orange-500'}`} onClick={toggleMenu}>Products</NavLink>
                    </li>

                    {/* Responsive Input filed */}
                    <li>
                        <form onSubmit={handleSearch} className='flex p-1 border-2 border-orange-500 rounded-full w-full'>
                            <input
                                type='text'
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder='Search Items...'
                                autoCapitalize='off'
                                className='flex-1 h-[38px] px-4 focus:outline-none rounded-l-full text-sm'
                            />
                            <button type='submit' className='justify-center items-center bg-gradient-to-b from-orange-600 to-orange-500 text-white w-[38px] h-[38px] flex rounded-full text-lg hover:from-orange-700 hover:to-orange-600 transition-all'>
                                <IoSearchSharp />
                            </button>
                        </form>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Navbar