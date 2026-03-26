import React from 'react'
import ProductCard from './ProductCard'
import pexelsImg from "../assets/pexels.png";
import frameImg from"../assets/frame.png";
import grayImg from"../assets/gray.png";
import printImg from"../assets/print.png";
import sweaterImg from"../assets/sweater.png";
import tshirtImg from"../assets/tshirt.png";
import shirtImg from"../assets/shirt.png";
import whiteImg from"../assets/white.png";




const products = [
    {
        "id": 1,
        "name": "Spread Collar Shirt",
        "price": 48.99,
        "rating": 5.0,
        "category": "Hot",
        image:pexelsImg,
    },
    {
        "id": 2,
        "name": "White Solid Formal Shirt",
        "price": 39.00,
        "rating": 4.9,
        "category": "Hot",
        image: whiteImg,
    },
    {
        "id": 3,
        "name": "Shine On Me Blouse",
        "price": 42.99,
        "rating": 4.8,
        "category": "Hot",
        image:frameImg,
    },
    {
        "id": 4,
        "name": "Gray Solid Padded Jacket",
        "price": 32.99,
        "rating": 4.7,
        "category": "Hot",
        image: grayImg,
    },
    {
        "id": 5,
        "name": "Printed Loose T-shirt",
        "price": 39.99,
        "rating": 5.0,
        "category": "Hot",
        image: printImg,
    },
    {
        "id": 6,
        "name": "Summer Wind Crop Shirt",
        "price": 39.95,
        "rating": 4.7,
        "category": "Hot",
        image: shirtImg,
    },
    {
        "id": 7,
        "name": "Tailored Jacket",
        "price": 46.00,
        "rating": 4.9,
        "category": "Hot",
        image: sweaterImg,
    },
    {
        "id": 8,
        "name": "Solid Round Neck T-shirt",
        "price": 36.00,
        "rating": 5.0,
        "category": "Hot",
        image: tshirtImg,
    }
]

function OurProducts() {
    return (
        <section className="bg-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10">
            <div className="max-w-5xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-8 sm:mb-10 md:mb-12">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a3d2b] font-serif mb-6 sm:mb-8">
                        Our Products
                    </h2>
                    <ul className="flex flex-wrap justify-center gap-3 sm:gap-4 md:w-1/2 md:m-auto font-medium uppercase">
                        <li className="text-[#1a3d2b] text-xs sm:text-sm">Sale</li>
                        <li className="text-[#1a3d2b] text-xs sm:text-sm underline">hot</li>
                        <li className="text-[#1a3d2b] text-xs sm:text-sm">new arrivals</li>
                        <li className="text-[#1a3d2b] text-xs sm:text-sm">accessories</li>
                    </ul>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12">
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
                
            </div>
        </section>
    )
}

export default OurProducts