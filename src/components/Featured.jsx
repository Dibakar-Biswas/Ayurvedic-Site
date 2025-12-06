import React from 'react';

const Featured = () => {
    const logos = [
        { name: 'The Times of India', url: 'https://logo.clearbit.com/timesofindia.indiatimes.com' },
        { name: 'YourStory', url: 'https://logo.clearbit.com/yourstory.com' },
        { name: 'Traveller', url: 'https://logo.clearbit.com/cntraveller.in' },
        { name: 'Livingetc', url: 'https://logo.clearbit.com/livingetc.com' },
        { name: 'The Voice of Fashion', url: 'https://logo.clearbit.com/thevoiceoffashion.com' },
        { name: 'GQ', url: 'https://logo.clearbit.com/gqindia.com' },
        { name: 'Lifestyle Asia', url: 'https://logo.clearbit.com/lifestyleasia.com' },
        { name: 'Vogue', url: 'https://logo.clearbit.com/vogue.in' },
        { name: 'Forbes', url: 'https://logo.clearbit.com/forbesindia.com' },
    ];

    
    const allLogos = [...logos, ...logos];

    return (
        <section className="bg-[#FFF7E2] py-12 overflow-hidden">
            <div className="max-w-4xl mx-auto text-center mb-10 px-4">
                <h2 className="font-display text-3xl font-bold text-[#3A643B] mb-3">Featured</h2>
                <p className="text-gray-600">Recognized and celebrated by leading publications – Amrutam in the spotlight!</p>
            </div>

            <div className="relative w-full overflow-hidden">
                
                <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-[#FFF7E2] to-transparent z-10 pointer-events-none"></div>
                <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-[#FFF7E2] to-transparent z-10 pointer-events-none"></div>

                <div className="flex items-center gap-16 w-max animate-scroll hover:[animation-play-state:paused]">
                    {allLogos.map((logo, index) => (
                        <div key={`${logo.name}-${index}`} className="flex-shrink-0 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300">
                            <img
                                src={logo.url}
                                alt={logo.name}
                                className="h-12 w-auto object-contain max-w-[150px]"
                                onError={(e) => {
                                    // Fallback to text if image fails
                                    e.target.style.display = 'none';
                                    e.target.parentNode.innerText = logo.name;
                                    e.target.parentNode.className = "flex-shrink-0 text-gray-500 font-serif font-bold text-xl px-4";
                                }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Featured;
