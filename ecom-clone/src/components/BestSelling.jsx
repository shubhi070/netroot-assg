import React from 'react'
import ProductCard from './ProductCard'
import blackcropImg from "../assets/blackcrop.png";
import regularImg from "../assets/regular.png";
import texturedImg from "../assets/textured.png";

const products = [
    {
        id: 1,
        image: regularImg,
        name: 'Regular Fit Long Sleeve Top',
        price: '38.95',
        rating: 5.0,
    },
    {
        id: 2,
        image: blackcropImg,
        name: 'Black Crop Tailored Jacket',
        price: '62.99',
        rating: 4.9,
    },
    {
        id: 3,
        image: texturedImg,
        name: 'Textured Sunset Shirt',
        price: '45.99',
        rating: 5.0,
    },
]

function BestSelling() {
    return (
        <section className="bg-white py-20 px-10">
            <div className="max-w-5xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-[#1a3d2b] font-serif mb-3">
                        Best selling
                    </h2>
                    <p className="text-[#5a8a6e] text-sm">
                        Get in on the trend with our curated selection of best-selling styles.
                    </p>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            image={product.image}
                            name={product.name}
                            price={product.price}
                            rating={product.rating}
                        />
                    ))}
                </div>

                {/* See All CTA */}
                <div className="flex justify-center">
                    <a
                        href="#"
                        className="inline-flex items-center gap-2 border border-[#1a3d2b] text-[#1a3d2b] text-sm font-medium px-8 py-3 rounded hover:bg-[#1a3d2b] hover:text-white transition-all duration-200"
                    >
                        See all
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    )
}

export default BestSelling