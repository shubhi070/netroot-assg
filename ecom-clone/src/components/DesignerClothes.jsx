import React from "react";
import dressImg from "../assets/dresses.png";
import outerwearImg from"../assets/outerwear.png";
import accessImg from"../assets/access.png";


const categories = [
    {
        id: 1,
        title: "Accessories",
        description:
            "Complete your ensemble with designer accessories such as handbags, scarves, belts, and hats.",
        image: accessImg
    },
    {
        id: 2,
        title: "Dresses",
        description:
            "Explore a stunning range of designer dresses, including evening gowns and chic day dresses.",
        image: dressImg
    },
    {
        id: 3,
        title: "Outerwear",
        description:
            "Browse luxurious designer coats, jackets, and blazers to stay stylishly warm during colder seasons.",
        image: outerwearImg
    },
];

const DesignerClothes = () => {
    return (
        <section className="w-full px-6 py-20 bg-white text-center">
            <div className="max-w-6xl mx-auto">

                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-semibold text-[#1F3D2B] mb-4">
                    Designer Clothes For You
                </h2>

                <p className="text-sm md:text-base text-[#355F4A] mb-12 max-w-2xl mx-auto">
                    Immerse yourself in the world of luxury fashion with our meticulously crafted designer clothes!
                </p>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {categories.map((item) => (
                        <div key={item.id} className="flex flex-col items-center">

                            {/* Image */}
                            <div className="w-full h-[320px] overflow-hidden mb-4">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-contain hover:scale-105 transition duration-300"
                                />
                            </div>

                            {/* Title */}
                            <h3 className="text-lg font-semibol text-[#1F3D2B] mb-2">
                                {item.title}
                            </h3>

                            {/* Description */}
                            <p className="text-sm text-gray-600 leading-relaxed px-2">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DesignerClothes;