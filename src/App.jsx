import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import Navbar from './components/Navbar/navbar'
import Banner from './components/Banner/Banner'
import Category from './components/Category/Category'
import Values from './components/Values/Values'
import Products from './components/Products/Products'
import Discount from './components/Discount/Discount'
import Process from './components/Process/Process'
import Testimonials from './components/Testimonials/Testimonials'
import Footer from './components/Footer/Footer'
import Fruits from './components/Fruits/Fruits'
import Dairy from './components/Dairy/Dairy'
import SeaFood from './components/SeaFood/SeaFood'
import AllProducts from './components/AllProducts/AllProducts'
import Cart from './components/Cart/Cart'
import SearchResults from './components/Search/SearchResults'
import AboutUs from './components/AboutUs/AboutUs'
import ContactUs from './components/ContactUs/ContactUs'
import Checkout from './components/Checkout/Checkout'
import Wishlist from './components/Wishlist/Wishlist'
import ProductDetail from './components/ProductDetail/ProductDetail'

const HomePage = () => {
  return (
    <>
      <Banner />
      <Category />
      <Values />
      <Products />
      <Discount />
      <Process />
      <Testimonials />
    </>
  )
}

const App = () => {
  return (
    <WishlistProvider>
      <CartProvider>
        <BrowserRouter>
          <div>
            <Navbar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/fruits" element={<Fruits />} />
              <Route path="/dairy" element={<Dairy />} />
              <Route path="/seafood" element={<SeaFood />} />
              <Route path="/allproducts" element={<AllProducts />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/product/:id" element={<ProductDetail />} />
            </Routes>
            <Footer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </WishlistProvider>
  )
}

export default App