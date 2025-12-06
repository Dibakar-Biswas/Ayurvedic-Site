import React from 'react';

const FeaturesSection = () => {
    return (
        <section className="bg-white py-20 px-4 md:px-16 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="font-sans text-4xl font-bold text-[#3A643B] mb-4">Why Doctors Choose Us?</h2>
                    <p className="text-gray-600 font-medium text-lg">Unlock the Benefits of Smarter Healthcare Management and Patient Care</p>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24">
                    
                    <div className="relative w-full md:w-1/2 flex justify-center h-[400px]">
                        
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#FFF7E2] rounded-full z-0"></div>

                        
                        <div className="absolute top-10 right-0 md:-right-10 bg-white p-4 rounded-xl shadow-lg z-10 w-[280px] flex items-center gap-3 animate-float">
                            <img
                                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop"
                                className="w-14 h-14 rounded-xl object-cover"
                                alt="Dr. Prema Narang"
                            />
                            <div className="flex-1">
                                <h4 className="font-bold text-sm text-gray-800">Dr. Prema Narang</h4>
                                <p className="text-xs text-gray-500">Gynecology + 2 others</p>
                                <p className="text-xs text-gray-400 mt-1">7 years of Experience</p>
                            </div>
                            <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-400">
                                <span className="material-icons-outlined text-sm">arrow_forward</span>
                            </button>
                        </div>

                        
                        <div className="absolute bottom-10 left-0 md:-left-4 bg-white p-6 rounded-2xl shadow-xl z-20 w-[240px] text-center animate-float-delayed border border-gray-50">
                            <p className="text-xs font-semibold text-gray-500 mb-4">Connecting...</p>
                            <div className="relative inline-block mb-3">
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                                    <img
                                        src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop"
                                        className="w-14 h-14 rounded-full object-cover border-2 border-white"
                                        alt="Doctor"
                                    />
                                </div>
                                <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 border-2 border-white rounded-full flex items-center justify-center">
                                    <span className="material-icons-outlined text-[10px] text-white">call</span>
                                </div>
                            </div>
                            <p className="text-[10px] text-gray-400 leading-tight">
                                You'll receive a call shortly from +91 7654321098. This call will be recorded for you to review later.
                            </p>
                        </div>

                        
                        <div className="absolute top-[20%] left-[10%] bg-[#DCE6DC] p-3 rounded-full shadow-md z-0 animate-bounce-slow opacity-80">
                            <span className="material-icons-outlined text-[#3A643B] text-2xl">call</span>
                        </div>
                    </div>

                    
                    <div className="w-full md:w-1/2 space-y-6">
                        <h3 className="font-sans text-3xl font-bold text-[#3A643B]">
                            Instant <span className="text-[#3A643B]">FREE 5-Mins Call</span>
                        </h3>
                        <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
                            We understand the importance of building trust with your patients. That’s why Amrutam offers a <span className="font-bold text-gray-800">free 5-minute call</span>, helping you connect instantly and foster lasting patient relationships with ease.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
