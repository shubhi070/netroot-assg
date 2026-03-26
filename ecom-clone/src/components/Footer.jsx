import React from "react";

const Footer = () => {
    return (
        <footer className="w-full bg-[#1F3D2B] text-white px-6 py-16">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

                {/* Brand */}
                <div>
                    <h2 className="text-2xl font-semibold mb-4">Rivo</h2>

                    <p className="mb-4 text-sm text-gray-300">Social Media</p>

                    <div className="flex gap-4 text-lg">
                        <span className="cursor-pointer">🌐</span>
                        <span className="cursor-pointer">🐦</span>
                        <span className="cursor-pointer">📸</span>
                    </div>
                </div>

                {/* Shop */}
                <div>
                    <h3 className="font-semibold mb-4">SHOP</h3>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li>Products</li>
                        <li>Overview</li>
                        <li>Pricing</li>
                        <li>Releases</li>
                    </ul>
                </div>

                {/* Company */}
                <div>
                    <h3 className="font-semibold mb-4">COMPANY</h3>
                    <ul className="space-y-2 text-sm text-gray-300">
                        <li>About Us</li>
                        <li>Contact</li>
                        <li>News</li>
                        <li>Support</li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
    <h3 className="font-semibold mb-4">STAY UP TO DATE</h3>

    <div className="flex border border-[#A8D5BA] rounded overflow-hidden">
        <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 text-sm text-black outline-none border-none"
        />
        <button className="bg-[#A8D5BA] text-black px-4 py-2 text-sm hover:opacity-90">
            SUBMIT
        </button>
    </div>
</div>
            </div>

            {/* Bottom */}
            <div className="max-w-6xl mx-auto mt-12 flex items-center gap-6 text-sm text-gray-300">
    
    <div className="flex-1 h-[1px] bg-gray-500"></div>

    <div className="flex gap-6">
        <span>Terms</span>
        <span>Privacy</span>
        <span>Cookies</span>
    </div>

</div>
        </footer>
    );
};

export default Footer;
