import React from "react";

const feedbacks = [
    {
        id: 1,
        name: "Emily Wilson",
        text: "The customer experience was exceptional from start to finish. The website is user-friendly, the checkout process was smooth, and the clothes I ordered fit perfectly. I'm beyond satisfied!",
    },
    {
        id: 2,
        name: "Sarah Thompson",
        text: "I absolutely love the quality and style of the clothing I purchased from this website. Customer service was outstanding, and I received my order quickly. Highly recommended!",
        highlight: true,
    },
    {
        id: 3,
        name: "Olivia Martinez",
        text: "I had a great experience shopping on this website. The clothes I bought are fashionable and comfortable. Highly satisfied!",
    },
];

const FeedbackCorner = () => {
    return (
        <section className="w-full px-6 py-20 bg-white text-center">
            <div className="max-w-6xl mx-auto">

                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-semibold text-[#1F3D2B] mb-12">
                    Feedback Corner
                </h2>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {feedbacks.map((item) => (
                        <div
                            key={item.id}
                            className={`p-6 rounded-sm text-left shadow-sm transition
                ${item.highlight
                                    ? "bg-[#A8D5BA] text-[#1F3D2B]"
                                    : "bg-gray-100 text-gray-700"
                                }`}
                        >
                            {/* Quote */}
                            <p className="text-2xl mb-3">“</p>

                            {/* Name */}
                            <h3 className="font-semibold mb-2">{item.name}</h3>

                            {/* Text */}
                            <p className="text-sm leading-relaxed">{item.text}</p>
                        </div>
                    ))}
                </div>

                {/* Arrows */}
                <div className="flex justify-center gap-4 mt-8">
                    <button className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300">
                        ‹
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center bg-[#A8D5BA] rounded hover:opacity-90">
                        ›
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FeedbackCorner;
