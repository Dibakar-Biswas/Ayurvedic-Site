import React from 'react';
import { Link } from 'react-router';

const DownloadAppSection = () => {
    return (
        <section className="bg-[#FFF7E2] py-20 px-4 md:px-16 overflow-hidden relative">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">

                {/* Left Content */}
                <div className="w-full lg:w-1/2 space-y-8 z-10">
                    <div>
                        <h2 className="font-sans text-4xl md:text-5xl font-bold text-[#3A643B] leading-tight mb-4">
                            Get Started Today – <br />
                            Download the App Now!
                        </h2>
                        <p className="text-gray-600 text-lg max-w-lg">
                            Simplify consultations, manage patients, and grow your practice—all in one place.
                        </p>
                    </div>

                    
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-[#FFF2D1] p-4 rounded-xl flex items-center gap-4 border border-[#FBEEC1]">
                            <span className="material-icons-outlined text-[#3A643B] text-3xl">spa</span>
                            <span className="text-sm font-bold text-gray-800">Build Trust and Community with Forum</span>
                        </div>
                        <div className="bg-[#FFF2D1] p-4 rounded-xl flex items-center gap-4 border border-[#FBEEC1]">
                            <span className="material-icons-outlined text-[#3A643B] text-3xl">monetization_on</span>
                            <span className="text-sm font-bold text-gray-800">Earn More with Pay Per Conversation</span>
                        </div>
                        <div className="bg-[#FFF2D1] p-4 rounded-xl flex items-center gap-4 border border-[#FBEEC1]">
                            <span className="material-icons-outlined text-[#3A643B] text-3xl">call</span>
                            <span className="text-sm font-bold text-gray-800">Attract Patients with 5-Minute Free Call</span>
                        </div>
                        <div className="bg-[#FFF2D1] p-4 rounded-xl flex items-center gap-4 border border-[#FBEEC1]">
                            <span className="material-icons-outlined text-[#3A643B] text-3xl">account_balance_wallet</span>
                            <span className="text-sm font-bold text-gray-800">Instant Access to Your Earnings with Wallet</span>
                        </div>
                    </div>

                    
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Link to='https://play.google.com/store/apps/details?id=com.amrutam&hl=en_IN' className="bg-black text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition-colors w-max">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-10" />
                        </Link>
                        <Link to='https://apps.apple.com/in/app/amrutam-ayurveda/id1604393598' className="bg-black text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition-colors w-max" >
                            <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-10" />
                        </Link>
                    </div>
                </div>

                
                <div className="w-full lg:w-1/2 relative flex justify-center items-center h-[600px]">

                    
                    <img
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop"
                        className="absolute top-10 left-10 w-16 h-16 rounded-full border-4 border-white shadow-lg animate-float"
                        alt="Doctor 1"
                    />
                    <img
                        src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=150&auto=format&fit=crop"
                        className="absolute bottom-20 left-0 w-12 h-12 rounded-full border-4 border-white shadow-lg animate-float-delayed"
                        alt="Doctor 2"
                    />
                    <img
                        src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=150&auto=format&fit=crop"
                        className="absolute top-1/3 right-0 w-14 h-14 rounded-full border-4 border-white shadow-lg animate-bounce-slow"
                        alt="Doctor 3"
                    />
                    <img
                        src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=150&auto=format&fit=crop"
                        className="absolute bottom-1/3 right-10 w-10 h-10 rounded-full border-4 border-white shadow-lg animate-float"
                        alt="Doctor 4"
                    />

                    
                    <div className="w-[300px] h-[600px] bg-black rounded-[45px] p-3 shadow-2xl border-[6px] border-gray-800 relative overflow-hidden bg-white z-10 transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                        
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-xl z-20"></div>

                       
                        <div className="h-full bg-[#FAFAFA] rounded-[35px] overflow-hidden flex flex-col pt-10">
                            <div className="px-6 mb-6">
                                <h2 className="text-2xl font-bold text-black">Appointments</h2>
                            </div>

                            <div className="px-4 space-y-4 overflow-y-auto pb-20 no-scrollbar">
                                
                                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex gap-3">
                                            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop" className="w-10 h-10 rounded-full" alt="User" />
                                            <div>
                                                <h4 className="font-bold text-sm text-black">Alana Sen</h4>
                                                <div className="flex gap-2 text-[10px] mt-1">
                                                    <span className="text-gray-500">Hairfall</span>
                                                    <span className="text-orange-500 bg-orange-50 px-1 rounded font-bold">Upcoming</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-600 mb-4 bg-gray-50 p-2 rounded-lg">
                                        <div className="flex items-center gap-1"><span className="material-icons-outlined text-sm">calendar_today</span> 13/09/2024</div>
                                        <div className="flex items-center gap-1"><span className="material-icons-outlined text-sm">schedule</span> 10:30 AM</div>
                                        <div className="flex items-center gap-1"><span className="material-icons-outlined text-sm">attach_money</span> INR 800</div>
                                        <div className="flex items-center gap-1"><span className="material-icons-outlined text-sm">videocam</span> Video</div>
                                    </div>

                                    <div className="flex gap-2">
                                        <button className="flex-1 border border-gray-200 text-gray-500 py-2 rounded-lg text-xs font-bold">Cancel</button>
                                        <button className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg text-xs font-bold">Reschedule</button>
                                    </div>
                                </div>

                                
                                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 opacity-60">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex gap-3">
                                            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop" className="w-10 h-10 rounded-full" alt="User" />
                                            <div>
                                                <h4 className="font-bold text-sm text-black">Alana Sen</h4>
                                                <div className="flex gap-2 text-[10px] mt-1">
                                                    <span className="text-gray-500">Hairfall</span>
                                                    <span className="text-red-500 bg-red-50 px-1 rounded font-bold">Cancelled</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-600 mb-4 bg-gray-50 p-2 rounded-lg">
                                        <div className="flex items-center gap-1"><span className="material-icons-outlined text-sm">calendar_today</span> 13/09/2024</div>
                                        <div className="flex items-center gap-1"><span className="material-icons-outlined text-sm">schedule</span> 10:30 AM</div>
                                    </div>
                                </div>
                            </div>

                            
                            <div className="mt-auto bg-[#1A1A1A] text-white p-4 flex justify-between items-center px-8 rounded-t-2xl">
                                <div className="flex flex-col items-center gap-1">
                                    <span className="material-icons-outlined text-gray-400">home</span>
                                    <span className="text-[8px]">Home</span>
                                </div>
                                <div className="flex flex-col items-center gap-1">
                                    <span className="material-icons-outlined text-[#E1D0A4]">calendar_today</span>
                                    <span className="text-[8px] text-[#E1D0A4]">Appointments</span>
                                </div>
                                <div className="flex flex-col items-center gap-1">
                                    <span className="material-icons-outlined text-gray-400">group</span>
                                    <span className="text-[8px]">Patients</span>
                                </div>
                                <div className="flex flex-col items-center gap-1">
                                    <span className="material-icons-outlined text-gray-400">payment</span>
                                    <span className="text-[8px]">Payments</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DownloadAppSection;
