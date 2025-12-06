import React from 'react';

const ForumSection = () => {
    return (
        <section className="bg-[#FFF7E2] py-20 px-4 md:px-16 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">

                
                <div className="w-full md:w-1/2 space-y-6 z-10 order-2 md:order-1">
                    <h2 className="font-sans text-3xl md:text-4xl font-bold text-[#3A643B]">
                        Forum for Meaningful Connections
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
                        We value your journey in Ayurveda. The Amrutam Forum helps you engage with patients, answer questions, while the "Thoughts" section allows you to share deeper Ayurvedic wisdom.
                    </p>
                </div>

                
                <div className="w-full md:w-1/2 relative h-[450px] flex justify-center items-center order-1 md:order-2">
                    
                    <div className="absolute w-[400px] h-[400px] bg-[#FBEEC1] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"></div>

                   
                    <div className="absolute top-0 left-10 md:left-20 bg-[#DCE6DC] w-16 h-16 rounded-full flex items-center justify-center z-10 shadow-sm animate-float">
                        <span className="material-icons-outlined text-[#3A643B] text-3xl">spa</span>
                    </div>

                    
                    <div className="absolute left-0 md:left-10 bottom-10 bg-white w-[200px] rounded-2xl shadow-xl z-20 overflow-hidden border border-gray-100 animate-float-delayed">
                        <div className="bg-[#EAF2EA] p-3 pb-6">
                            <span className="font-bold text-gray-700">Forum</span>
                        </div>
                        <div className="px-3 -mt-4">
                            <div className="flex bg-white rounded-lg shadow-sm p-1 mb-3">
                                <div className="flex-1 text-center text-[10px] py-1 text-gray-400">Questions</div>
                                <div className="flex-1 text-center text-[10px] py-1 bg-black text-white rounded-md font-medium">Thoughts</div>
                            </div>

                            <div className="space-y-2 pb-4">
                                <div className="flex items-center gap-2">
                                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" className="w-6 h-6 rounded-full" alt="User" />
                                    <div>
                                        <p className="text-[10px] font-bold">Dr. Vasanth...</p>
                                        <p className="text-[8px] text-gray-400">3 min read</p>
                                    </div>
                                </div>
                                <p className="text-[9px] font-bold text-gray-800 leading-tight">Thoughts | Can Ayurveda help with stress and mental health...</p>
                                <div className="space-y-1">
                                    <div className="h-1 bg-gray-100 rounded w-full"></div>
                                    <div className="h-1 bg-gray-100 rounded w-5/6"></div>
                                    <div className="h-1 bg-gray-100 rounded w-4/6"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                   
                    <div className="absolute right-0 top-10 md:top-20 bg-white w-[280px] md:w-[320px] rounded-xl shadow-2xl z-10 overflow-hidden border border-gray-100 animate-float">
                        <div className="flex border-b border-gray-100">
                            <div className="flex-1 text-center py-3 text-sm font-semibold text-[#3A643B] border-b-2 border-[#3A643B]">Questions</div>
                            <div className="flex-1 text-center py-3 text-sm text-gray-400">Thoughts</div>
                        </div>

                        <div className="p-4 space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop" className="w-8 h-8 rounded-full" alt="User" />
                                    <span className="text-xs font-semibold">Priya Singh</span>
                                </div>
                                <button className="bg-[#3A643B] text-white text-[10px] px-3 py-1.5 rounded-full font-medium">Ask Question</button>
                            </div>

                            <div className="pt-2 border-t border-gray-50">
                                <div className="flex gap-2 mb-2">
                                    <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
                                        <span className="material-icons-outlined text-gray-500 text-xs">person</span>
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold">Anonymous</p>
                                        <p className="text-[10px] text-gray-400">10 days ago</p>
                                    </div>
                                </div>
                                <p className="text-xs font-medium text-gray-800 mb-1">Question: Can Ayurveda help with stress and mental health issues?</p>
                                <p className="text-[10px] text-gray-500 leading-relaxed">
                                    Explore the potential benefits of traditional Ayurvedic practices in managing stress...
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ForumSection;
