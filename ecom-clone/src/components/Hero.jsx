import React from 'react'
import Navbar from './Navbar'

function Hero() {
    return (
        <section className="bg-[#c8f0d4] min-h-screen flex flex-col">
            {/* Navbar */}
            <Navbar />

            {/* Hero Content */}
            <div className="flex-1 flex flex-col lg:flex-row items-center justify-between px-4 sm:px-8 md:px-12 lg:px-16 py-6 sm:py-8 md:py-10 max-w-7xl mx-auto w-full gap-8 lg:gap-0">
                {/* Left: Text + CTA */}
                <div className="max-w-full sm:max-w-md text-center lg:text-left">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1a3d2b] leading-tight font-serif mb-4 sm:mb-6">
                        Discover and<br />Find Your Own<br />Fashion!
                    </h1>
                    <p className="text-[#2d5a42] text-sm sm:text-base leading-relaxed mb-6 sm:mb-10 max-w-xs mx-auto lg:mx-0">
                        Explore our curated collection of stylish clothing and accessories tailored to your unique taste.
                    </p>
                    <a
                        href="#"
                        className="inline-block bg-[#1a3d2b] text-[#c8f0d4] text-xs sm:text-sm font-bold tracking-widest uppercase px-6 sm:px-10 py-3 sm:py-4 rounded hover:bg-[#2d5a42] transition-colors duration-200 shadow-md"
                    >
                        Explore Now
                    </a>
                </div>

                {/* Right: Model Image with decorative dots */}
                <div className="relative flex items-center justify-center w-full lg:w-auto">
                    {/* Model Image Card */}
                    <div className="relative z-10 w-[280px] h-[320px] sm:w-[340px] sm:h-[390px] md:w-[360px] md:h-[410px] lg:w-[380px] lg:h-[430px] rounded-3xl rounded-tl-[80px] sm:rounded-tl-[100px] md:rounded-tl-[110px] lg:rounded-tl-[120px] rounded-br-[70px] sm:rounded-br-[85px] md:rounded-br-[95px] lg:rounded-br-[100px] overflow-hidden">
                        <img
                            src="/hero.png"
                            alt="Fashion model in green outfit"
                            className="w-full h-full object-cover object-top"
                        />
                    </div>
                    {/* Dot grid — top right */}
                    <div className="hidden sm:grid absolute top-4 sm:top-8 md:top-10 lg:top-12 right-4 sm:right-8 md:right-10 lg:right-12 grid-cols-5 gap-1 sm:gap-2 opacity-60 z-10">
                        {Array.from({ length: 25 }).map((_, i) => (
                            <span key={i} className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-[#2d6644] block" />
                        ))}
                    </div>

                    {/* Dot grid — bottom left */}
                    <div className="hidden sm:grid absolute bottom-4 sm:bottom-6 md:bottom-7 lg:bottom-8 left-4 sm:left-6 md:left-7 lg:left-8 grid-cols-5 gap-1 sm:gap-2 opacity-60 z-10">
                        {Array.from({ length: 25 }).map((_, i) => (
                            <span key={i} className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-[#2d6644] block" />
                        ))}
                    </div>

                </div>
            </div>
        </section >
    )
}

export default Hero