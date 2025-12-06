import React, { useState } from 'react';
import { Link } from 'react-router';

const FAQPage = () => {
    const tabs = ['Consultation', 'Wallet', 'Forum', 'Shop'];
    const [activeTab, setActiveTab] = useState('Consultation');
    const [openIndex, setOpenIndex] = useState(0);

    const questions = [
        "What types of consultations are available?",
        "Can I get refund for the wallet money?",
        "What is the Amrutam Forum?",
        "Can I pause the audio consultation?",
        "Is there a minimum duration for an audio consultation?",
        "Can I get refund for the wallet money?",
        "What is the Amrutam Forum?",
        "Can I pause the audio consultation?",
        "Is there a minimum duration for an audio consultation?"
    ];

    return (
        <div className="bg-[#FFF7E2] min-h-screen">
            

           
            <div className="relative bg-[#EAF2EA] py-16 text-center overflow-hidden">
               
                <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                   
                    <div className="absolute top-[-50px] left-[-50px] w-40 h-40 bg-green-200 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-[-50px] right-[-50px] w-60 h-60 bg-green-200 rounded-full blur-3xl"></div>
                </div>

                <h1 className="relative z-10 text-4xl font-bold text-[#3A643B] mb-8">FAQ</h1>

                <div className="relative z-10 max-w-xl mx-auto px-4">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search for any queries that you have"
                            className="w-full bg-white rounded-full py-3 px-12 shadow-sm border border-gray-200 focus:outline-none focus:border-[#3A643B] text-sm"
                        />
                        <span className="material-icons-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                    </div>
                </div>
            </div>

            
            <div className="max-w-4xl mx-auto px-4 py-12">

               
                <div className="flex justify-center gap-8 md:gap-16 border-b border-[#E0E0E0] mb-12 overflow-x-auto">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-3 text-lg font-medium transition-colors whitespace-nowrap
                                ${activeTab === tab
                                    ? 'text-[#3A643B] border-b-4 border-[#3A643B]'
                                    : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                
                <div className="space-y-4 mb-16">
                    {questions.map((q, index) => (
                        <div key={index} className="border-b border-[#E0E0E0] pb-4">
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                                className="w-full flex justify-between items-center text-left py-2 hover:text-[#3A643B] transition-colors"
                            >
                                <span className="text-[#3A4743] font-medium text-base md:text-lg">{q}</span>
                                <span className={`material-icons-outlined text-gray-400 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}>
                                    expand_more
                                </span>
                            </button>

                            <div className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-40 mt-2 opacity-100' : 'max-h-0 opacity-0'}`}>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    We provide three types of consultations – video, instant call and chat consultation.
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mb-20">
                    <button className="bg-white border border-[#E0E0E0] text-gray-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 mx-auto shadow-sm">
                        Load More <span className="material-icons-outlined text-sm">chevron_right</span>
                    </button>
                </div>
            </div>

            
            <div className="bg-[#FFF8E6] py-16 px-4 md:px-16 overflow-hidden">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">

                
                    <div className="w-full md:w-1/2">
                        <h2 className="text-3xl font-bold text-[#3A643B] mb-4 leading-tight">
                            Download Amrutam Ayurveda <br /> App Now
                        </h2>
                        <p className="text-gray-600 mb-8 max-w-md">
                            The Amrutam Ayurveda App is your one-stop app for all things Ayurveda! Apart from mimicking the website, the app has added benefits
                        </p>

                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="bg-[#FFFDF5] p-3 rounded-xl border border-[#FBEEC1] flex items-center gap-3">
                                <div className="bg-[#EAF2EA] p-2 rounded-full text-[#3A643B]"><span className="material-icons-outlined">description</span></div>
                                <span className="text-xs font-bold text-gray-700">Access To Prescriptions</span>
                            </div>
                            <div className="bg-[#FFFDF5] p-3 rounded-xl border border-[#FBEEC1] flex items-center gap-3">
                                <div className="bg-[#EAF2EA] p-2 rounded-full text-[#3A643B]"><span className="material-icons-outlined">monitor_heart</span></div>
                                <span className="text-xs font-bold text-gray-700">Track Health Efficiently</span>
                            </div>
                            <div className="bg-[#FFFDF5] p-3 rounded-xl border border-[#FBEEC1] flex items-center gap-3">
                                <div className="bg-[#EAF2EA] p-2 rounded-full text-[#3A643B]"><span className="material-icons-outlined">chat</span></div>
                                <span className="text-xs font-bold text-gray-700">Direct Chat With Doctors</span>
                            </div>
                            <div className="bg-[#FFFDF5] p-3 rounded-xl border border-[#FBEEC1] flex items-center gap-3">
                                <div className="bg-[#EAF2EA] p-2 rounded-full text-[#3A643B]"><span className="material-icons-outlined">notifications_active</span></div>
                                <span className="text-xs font-bold text-gray-700">In-App Reminders For Consultations</span>
                            </div>
                        </div>

                        <div className="flex gap-4">
                        
                            <Link to='https://play.google.com/store/apps/details?id=com.amrutam&hl=en_IN'>
                            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" className="h-10 cursor-pointer" alt="Google Play" />
                            </Link>
                            <Link to='https://apps.apple.com/in/app/amrutam-ayurveda/id1604393598'>
                                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" className="h-10 cursor-pointer" alt="App Store" />
                            </Link>
                            
                        </div>
                    </div>

                   
                    <div className="w-full md:w-1/2 relative h-[400px] flex justify-center items-center">
                        <div className="absolute top-10 left-0 bg-[#3A643B] text-white p-4 rounded-xl shadow-lg w-40 z-20 animate-float">
                            <h4 className="font-bold text-sm mb-1">Engagement Time</h4>
                            <p className="text-xl font-bold mb-2">6hr 33s</p>
                            <div className="h-8 bg-white/20 rounded-md overflow-hidden relative">
                                <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-white/40 to-transparent clip-path-wave"></div>
                            </div>
                        </div>

                        
                        <div className="relative z-10 w-[220px] bg-black rounded-[30px] border-[4px] border-gray-800 overflow-hidden shadow-2xl h-[450px]">
                            <img
                                src="https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=400&auto=format&fit=crop"
                                className="w-full h-full object-cover"
                                alt="App Screen"
                            />
                        </div>

                        <div className="absolute bottom-10 right-10 bg-[#DCE6DC] p-3 rounded-xl shadow-md w-32 z-20 animate-float-delayed flex flex-col items-center">
                            <div className="flex -space-x-2 mb-2">
                                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" className="w-8 h-8 rounded-full border-2 border-white" alt="u1" />
                                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop" className="w-8 h-8 rounded-full border-2 border-white" alt="u2" />
                            </div>
                            <p className="font-bold text-xs text-center">10K+ <br /> Downloads</p>
                        </div>

                   
                        <svg className="absolute top-0 right-20 w-16 h-16 text-[#3A643B]" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                            <path d="M10,50 Q50,10 90,50" strokeWidth="2" strokeDasharray="5,5" />
                            <path d="M85,45 L90,50 L85,55" strokeWidth="2" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FAQPage;
