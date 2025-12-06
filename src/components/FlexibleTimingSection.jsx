import React from 'react';

const FlexibleTimingSection = () => {
    return (
        <section className="bg-white py-20 px-4 md:px-16 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24">

                
                <div className="w-full md:w-1/2 relative h-[450px] flex justify-center items-center">
                    
                    <div className="absolute w-[350px] h-[350px] bg-[#FFF7E2] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"></div>

                   
                    <div className="absolute top-10 right-20 bg-[#DCE6DC] w-16 h-16 rounded-full flex items-center justify-center z-10 animate-bounce-slow">
                        <span className="material-icons-outlined text-[#3A643B] text-3xl">work_history</span>
                    </div>

                    
                    <div className="absolute top-10 left-0 md:left-4 bg-white p-4 rounded-xl shadow-lg z-20 w-[240px] animate-float">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Online</span>
                            <div className="w-8 h-4 bg-green-500 rounded-full relative">
                                <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div>
                            </div>
                        </div>
                        <h5 className="text-xs font-bold text-gray-700 mb-2 border-b pb-2">Feedback and Reviews</h5>
                        <div className="flex gap-2">
                            <div className="border border-gray-100 rounded p-2 flex-1 text-center">
                                <p className="text-[8px] text-gray-400">Average Ratings</p>
                                <p className="font-bold text-sm text-black">★ 4.0</p>
                            </div>
                            <div className="border border-gray-100 rounded p-2 flex-1 text-center">
                                <p className="text-[8px] text-gray-400">Total Ratings</p>
                                <p className="font-bold text-sm text-black">★ 210</p>
                            </div>
                        </div>
                    </div>

                    
                    <div className="absolute bottom-10 right-0 md:right-10 bg-white p-4 rounded-xl shadow-xl z-20 w-[300px] animate-float-delayed border border-gray-50">
                        <div className="flex gap-3">
                            <img
                                src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=200&auto=format&fit=crop"
                                className="w-20 h-20 rounded-xl object-cover"
                                alt="Dr. Prerna Narang"
                            />
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-bold text-sm text-gray-800">Dr. Prerna Narang <span className="text-green-500">•</span></h4>
                                </div>
                                <p className="text-[10px] text-gray-500 mt-1">Male-Female Infertility</p>
                                <p className="text-[10px] text-gray-500">7 years of Experience</p>
                                <p className="text-[10px] text-gray-500">English, Hindi, Marathi</p>
                            </div>
                        </div>

                        <div className="mt-4 flex gap-2">
                            <div className="border border-gray-200 rounded p-1.5 text-center flex-1">
                                <p className="text-[9px] font-semibold text-gray-600">Chat Consultation</p>
                                <p className="text-[8px] text-green-600">Free</p>
                            </div>
                            <div className="border border-gray-200 rounded p-1.5 text-center flex-1">
                                <p className="text-[9px] font-semibold text-gray-600">Video Consultation</p>
                                <p className="text-[8px] text-green-600">₹ 800</p>
                            </div>
                            <div className="border border-gray-200 rounded p-1.5 text-center flex-1">
                                <p className="text-[9px] font-semibold text-gray-600">Instant Call</p>
                                <p className="text-[8px] text-green-600">Free</p>
                            </div>
                        </div>
                    </div>

                </div>

                
                <div className="w-full md:w-1/2 space-y-6">
                    <h2 className="font-sans text-3xl md:text-4xl font-bold text-[#3A643B]">
                        Flexible Work Timing
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
                        We recognize the importance of managing your time. With the availability toggle in the doctor’s app, you control when patients can book consultations, ensuring a balanced and stress-free practice.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default FlexibleTimingSection;
