import React from "react";
import girl from '../assets/girl.png'

const ExclusiveOffer = () => {
    return (
        <section className="w-full px-6 py-16 bg-white">
            <div className="max-w-6xl mx-auto bg-[#A8D5BA] flex flex-col md:flex-row items-center overflow-hidden">

                {/* Left Image */}
                <div className="w-full md:w-1/2 h-[496px]">
                    <img
                        src={girl} // replace with your asset
                        alt="Exclusive Offer"
                        className="w-full h-full object-contain"
                    />
                </div>

                {/* Right Content */}
                <div className="w-full md:w-1/2 p-8 md:p-12 text-[#1F3D2B]">
                    <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                        Exclusive offer
                    </h2>

                    <p className="text-sm md:text-base text-[#355F4A] mb-6 leading-relaxed">
                        Unlock the ultimate style upgrade with our exclusive offer.
                        Enjoy savings of up to 40% off on our latest New Arrivals
                    </p>

                    {/* Timer */}
                    <div className="flex gap-4 mb-6">
                        {[
                            { value: "06", label: "Days" },
                            { value: "18", label: "Hours" },
                            { value: "48", label: "Min" },
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="bg-white px-4 py-3 text-center shadow-sm"
                            >
                                <p className="text-lg font-semibold">{item.value}</p>
                                <p className="text-xs text-gray-500">{item.label}</p>
                            </div>
                        ))}
                    </div>

                    {/* Button */}
                    <button className="bg-[#1F3D2B] text-white px-6 py-3 text-sm font-medium hover:opacity-90 transition">
                        BUY NOW
                    </button>
                </div>
            </div>
        </section>
    );
};

export default ExclusiveOffer;
