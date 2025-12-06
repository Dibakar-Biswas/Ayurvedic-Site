import React, { useState } from 'react';

const Testimonials = () => {
    const reviews = [
        {
            id: 1,
            name: "Dr. Pooja Deshmukh",
            qualification: "BAMS",
            stars: 4,
            quote: "Amrutam's formulations stay true to the ancient wisdom of Ayurveda. Their authentic, chemical-free products help restore balance and promote holistic well-being. I often recommend them to my patients seeking natural healing.",
            image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop"
        },
        {
            id: 2,
            name: "Dr. Rajesh Iyer",
            qualification: "Ayurvedic Practitioner",
            stars: 5,
            quote: "Amrutam beautifully bridges the gap between traditional Ayurveda and modern wellness. Their high-quality ingredients and ethical practices make them a trustworthy choice for those looking to embrace a healthier lifestyle.",
            image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&auto=format&fit=crop"
        },
        {
            id: 3,
            name: "Dr. Ananya Sharma",
            qualification: "BAMS",
            stars: 4,
            quote: "As an Ayurvedic practitioner, I appreciate Amrutam's commitment to purity and efficacy. Their herbal blends are carefully crafted, ensuring maximum benefits without side effects. I've personally seen positive results using their products.",
            image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=200&auto=format&fit=crop"
        }
    ];

    return (
        <section className="bg-[#FFF7E2] py-20 px-4 overflow-hidden">
            <div className="max-w-7xl mx-auto text-center mb-16">
                <h2 className="font-sans text-3xl md:text-4xl font-bold text-[#3A643B] mb-4">
                    What other Ayurvedic Doctors are Saying
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Trusted by experts – Hear what Ayurvedic doctors say about Amrutam!
                </p>
            </div>

            <div className="flex flex-col md:flex-row justify-center items-center gap-8 relative max-w-6xl mx-auto">
                {reviews.map((review, index) => {
                    const isCenter = index === 1; 
                    return (
                        <div
                            key={review.id}
                            className={`relative rounded-2xl p-8 transition-all duration-300 w-full md:w-[350px]
                                ${isCenter
                                    ? 'bg-[#FFF2D1] scale-105 shadow-xl z-20 md:-mt-4'
                                    : 'bg-[#FFF8E6] scale-100 shadow-md z-10 opacity-80 md:opacity-100'
                                }
                            `}
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <img
                                    src={review.image}
                                    alt={review.name}
                                    className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm"
                                />
                                <div className="text-left">
                                    <h4 className="font-bold text-gray-800 text-sm">{review.name}</h4>
                                    <p className="text-xs text-gray-500">{review.qualification}</p>
                                    <div className="flex text-yellow-400 text-sm mt-1">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className="material-icons-outlined" style={{ fontSize: '16px' }}>
                                                {i < review.stars ? 'star' : 'star_border'}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <p className="text-gray-600 text-sm italic text-left leading-relaxed">
                                "{review.quote}"
                            </p>
                        </div>
                    );
                })}
            </div>

            
            <div className="flex justify-center gap-2 mt-8">
                <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                <div className="w-2 h-2 rounded-full bg-[#3A643B]"></div>
                <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            </div>
        </section>
    );
};

export default Testimonials;
