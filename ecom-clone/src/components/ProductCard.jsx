import React from 'react'

/**
 * Reusable ProductCard component
 * @param {string} image - path to product image
 * @param {string} name  - product name
 * @param {string} price - product price e.g. "$38.95"
 * @param {number} rating - rating out of 5 e.g. 5.0
 */
function ProductCard({ image, name, price, rating }) {
    return (
        <div className="flex flex-col group cursor-pointer">
            {/* Image Container */}
            <div className="w-full aspect-[3/4] bg-[#d6f0e0] overflow-hidden mb-4 relative">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>

            {/* Product Info */}
            <h3 className="text-sm font-medium text-[#1a3d2b] leading-snug flex-1 justify-center flex">
                {name}
            </h3>
            <div className="flex items-center justify-center gap-6">

                <p className="text-sm font-semibold text-[#1a3d2b] mt-1">$ {price}</p>
                {/* Divider */}
                <span className="text-[#a0c4ae] text-sm">|</span>

                {/* Rating */}
                <div className="flex items-center gap-1 shrink-0">
                    <span className="text-sm font-medium text-[#1a3d2b]">{rating.toFixed(1)}</span>
                    <svg
                        className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                </div>
            </div>

            {/* Price */}
        </div>
    )
}

export default ProductCard