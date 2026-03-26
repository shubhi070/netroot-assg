import React, { useState } from 'react'

function Navbar() {
    const [cartCount] = useState(1)

    return (
        <nav className="max-w-7xl w-full mx-auto px-10 py-4 flex items-center justify-between bg-[#c8f0d4]">
            {/* Logo */}
            <div className="text-2xl font-extrabold text-[#1a3d2b] tracking-tight font-serif">
                Rivo
            </div>

            {/* Nav Links */}
            <ul className="hidden md:flex items-center gap-10 text-sm font-semibold tracking-widest text-[#1a3d2b] uppercase">
                <li>
                    <a href="#" className="hover:opacity-70 transition-opacity duration-200">
                        Home
                    </a>
                </li>
                <li>
                    <a href="#" className="hover:opacity-70 transition-opacity duration-200">
                        Shop
                    </a>
                </li>
                <li>
                    <a href="#" className="hover:opacity-70 transition-opacity duration-200">
                        Features
                    </a>
                </li>
                <li>
                    <a href="#" className="hover:opacity-70 transition-opacity duration-200">
                        Contact
                    </a>
                </li>
            </ul>

            {/* Right Side */}
            <div className="flex items-center gap-4">
                {/* Cart Icon */}
                <button className="relative text-[#1a3d2b] hover:opacity-70 transition-opacity duration-200">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.8}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                    </svg>
                    {cartCount > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 bg-[#2bb56a] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                            {cartCount}
                        </span>
                    )}
                </button>

                {/* Login Button */}
                <a
                    href="#"
                    className="border border-[#1a3d2b] text-[#1a3d2b] text-sm font-semibold px-6 py-2 rounded hover:bg-[#1a3d2b] hover:text-[#c8f0d4] transition-all duration-200 tracking-wide"
                >
                    LOGIN
                </a>
            </div>
        </nav>
    )
}

export default Navbar