import React, { useEffect, useRef, useState } from 'react'

const AnimatedSection = ({ children, animation = 'fade-up', delay = 0 }) => {
    const [isVisible, setIsVisible] = useState(false)
    const sectionRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                }
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        )

        if (sectionRef.current) {
            observer.observe(sectionRef.current)
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current)
            }
        }
    }, [])

    const animationClasses = {
        'fade-up': 'translate-y-20 opacity-0',
        'fade-down': '-translate-y-20 opacity-0',
        'fade-left': 'translate-x-20 opacity-0',
        'fade-right': '-translate-x-20 opacity-0',
        'zoom-in': 'scale-90 opacity-0',
        'zoom-out': 'scale-110 opacity-0'
    }

    return (
        <div
            ref={sectionRef}
            className={`transition-all duration-1000 ease-out ${isVisible
                    ? 'translate-y-0 translate-x-0 scale-100 opacity-100'
                    : animationClasses[animation]
                }`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    )
}

export default AnimatedSection
