import React from 'react';

const SessionModeSection = () => {
    return (
        <section className="bg-white py-20 px-4 md:px-16 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24">

                
                <div className="w-full md:w-1/2 relative h-[450px] flex justify-center items-center">
                    
                    <div className="absolute w-[350px] h-[350px] bg-[#FFF7E2] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"></div>

                    
                    <div className="absolute top-[10%] right-[20%] bg-[#DCE6DC] w-16 h-16 rounded-full flex items-center justify-center z-10 animate-bounce-slow">
                        <span className="material-icons-outlined text-[#3A643B] text-3xl">medical_services</span>
                    </div>

                    
                    <div className="absolute top-10 left-0 md:left-10 bg-white p-6 rounded-2xl shadow-xl z-20 w-[260px] animate-float">
                        <h4 className="font-bold text-xs text-black mb-4">Select your mode of session</h4>
                        <div className="grid grid-cols-3 gap-2">
                            <div className="border border-gray-200 rounded-lg p-2 text-center">
                                <p className="font-bold text-[10px] text-gray-800">Free Call</p>
                                <p className="text-[8px] text-gray-400">10 mins</p>
                            </div>
                            <div className="border border-green-500 bg-green-50 rounded-lg p-2 text-center relative">
                                <p className="font-bold text-[10px] text-green-700">Video</p>
                                <p className="text-[8px] text-green-600">45 mins</p>
                                <span className="absolute -top-1 -right-1 material-icons text-green-600 text-[10px]">check_circle</span>
                            </div>
                            <div className="border border-gray-200 rounded-lg p-2 text-center">
                                <p className="font-bold text-[10px] text-gray-800">Chat</p>
                                <p className="text-[8px] text-gray-400">10 mins</p>
                            </div>
                        </div>
                    </div>

                    
                    <div className="absolute bottom-10 right-0 md:right-10 bg-white p-6 rounded-2xl shadow-xl z-20 w-[260px] animate-float-delayed">
                        <h4 className="font-semibold text-xs text-gray-800 mb-3 border-b border-gray-100 pb-2">
                            Hi, Dr. Prema, here are my details:
                        </h4>
                        <div className="space-y-1.5 text-[11px]">
                            <div className="flex">
                                <span className="w-16 font-bold text-gray-400">Name:</span>
                                <span className="font-semibold text-gray-700">Geetanjali Shah</span>
                            </div>
                            <div className="flex">
                                <span className="w-16 font-bold text-gray-400">Age:</span>
                                <span className="font-semibold text-gray-700">34</span>
                            </div>
                            <div className="flex">
                                <span className="w-16 font-bold text-gray-400">Gender:</span>
                                <span className="font-semibold text-gray-700">Female</span>
                            </div>
                            <div className="flex">
                                <span className="w-16 font-bold text-gray-400">Height:</span>
                                <span className="font-semibold text-gray-700">154 cm</span>
                            </div>
                            <div className="flex">
                                <span className="w-16 font-bold text-gray-400">Weight:</span>
                                <span className="font-semibold text-gray-700">64 kg</span>
                            </div>
                            <div className="flex">
                                <span className="w-16 font-bold text-gray-400">Concern:</span>
                                <span className="font-semibold text-gray-700">Immunity</span>
                            </div>
                        </div>
                    </div>
                </div>

                
                <div className="w-full md:w-1/2 space-y-6">
                    <h2 className="font-sans text-3xl md:text-4xl font-bold text-[#3A643B]">
                        Choose Your Session Mode
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
                        Amrutam offers you to connect with patients via Instant Chat, Instant Call, or Schedule Video call. Each option offers flexibility and personalized care to suit individual needs.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default SessionModeSection;
