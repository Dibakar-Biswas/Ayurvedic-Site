import React, { useState } from 'react';

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const faqs = [
        "What is Amrutam?",
        "How does Amrutam help me grow as a practitioner?",
        "How do I become a part of Amrutam Doctor?",
        "What is Amrutam Global as a platform?",
        "What documents do I need to provide?",
        "Is there a fee to join Amrutam?"
    ];

    return (
        <section className="bg-[#FFF7E2] py-20 px-4 md:px-16 pb-32">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="font-sans text-3xl md:text-4xl font-bold text-[#3A643B] mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-gray-600">
                        Find quick answers to common questions to help you navigate the app and its features easily.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((question, index) => (
                        <div
                            key={index}
                            className="bg-[#FFF7E2] border-b border-[#D4D4D4] overflow-hidden transition-all duration-300"
                        >
                            <button
                                className="w-full text-left py-5 px-2 flex justify-between items-center focus:outline-none group"
                                onClick={() => toggleAccordion(index)}
                            >
                                <span className="text-[#3A4743] font-medium text-lg group-hover:text-[#3A643B] transition-colors">
                                    {question}
                                </span>
                                <span className={`material-icons-outlined transform transition-transform duration-300 text-gray-500
                                    ${openIndex === index ? 'rotate-45' : ''}`}
                                >
                                    add
                                </span>
                            </button>

                            <div
                                className={`px-2 text-gray-600 leading-relaxed overflow-hidden transition-all duration-300 ease-in-out
                                    ${openIndex === index ? 'max-h-40 py-4 opacity-100' : 'max-h-0 py-0 opacity-0'}`}
                            >
                                <p>
                                    At Amrutam, we are committed to holistic wellness through authentic Ayurvedic practices.
                                    This platform allows doctors to connect with patients globally, manage appointments, and share their expertise.
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <button className="bg-[#3A643B] hover:bg-[#2F5233] text-white text-base font-bold px-8 py-3 rounded-lg shadow-lg transition-transform hover:scale-105">
                        See More
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
