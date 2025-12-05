import React, { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import ProductsList from '../ProductsList/ProductsList'
import Card from '../Cards/Card'
import AnimatedSection from '../AnimatedSection/AnimatedSection'

const SearchResults = () => {
    const [searchParams] = useSearchParams()
    const query = searchParams.get('q') || ''
    const [results, setResults] = useState([])

    useEffect(() => {
        if (query) {
            const filtered = ProductsList.filter(product =>
                product.name.toLowerCase().includes(query.toLowerCase()) ||
                product.category.toLowerCase().includes(query.toLowerCase())
            )
            setResults(filtered)
        }
    }, [query])

    return (
        <div className='min-h-screen pt-40 pb-20'>
            <div className='max-w-[1400px] mx-auto px-10'>
                <AnimatedSection animation="fade-down">
                    <div className='mb-10 mt-4'>
                        <h1 className='text-4xl font-bold text-zinc-800'>
                            Search Results for "{query}"
                        </h1>
                        <p className='text-zinc-600 mt-2'>
                            Found {results.length} {results.length === 1 ? 'product' : 'products'}
                        </p>
                    </div>
                </AnimatedSection>

                {results.length > 0 ? (
                    <div className='grid grid-cols-1 md:grid-cols-4 gap-10'>
                        {results.map((product, index) => (
                            <AnimatedSection animation="zoom-in" delay={index * 100} key={product.id}>
                                <Card
                                    id={product.id}
                                    image={product.image}
                                    name={product.name}
                                    price={product.price}
                                />
                            </AnimatedSection>
                        ))}
                    </div>
                ) : (
                    <AnimatedSection animation="fade-up" delay={200}>
                        <div className='text-center py-20'>
                            <h2 className='text-2xl font-bold text-zinc-800 mb-4'>No products found</h2>
                            <p className='text-zinc-600 mb-8'>Try searching with different keywords</p>
                            <Link
                                to="/"
                                className='bg-gradient-to-b from-orange-600 to-orange-500 text-white px-8 py-3 rounded-lg text-lg hover:scale-105 transition-all duration-300 ease-in-out hover:shadow-lg inline-block'
                            >
                                Back to Home
                            </Link>
                        </div>
                    </AnimatedSection>
                )}
            </div>
        </div>
    )
}

export default SearchResults
