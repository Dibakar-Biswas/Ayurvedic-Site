import React, { useState } from 'react';

const AppShowcaseSection = () => {
    const [activeTab, setActiveTab] = useState('Consultations');
    const tabs = ['Consultations', 'Payment withdrawal', 'Schedule'];

    return (
        <section className="bg-[#FFF7E2] pb-24 px-4 overflow-hidden relative">
            <div className="max-w-7xl mx-auto flex flex-col items-center">

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-16 relative z-10">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-8 py-3 rounded-lg border transition-all font-medium text-lg
                                ${activeTab === tab
                                    ? 'bg-[#3A643B] text-white border-[#3A643B] shadow-lg'
                                    : 'bg-[#FFFDF5] text-[#3A643B] border-[#DCE6DC] hover:border-[#3A643B]'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Phones Container */}
                <div className="flex flex-col md:flex-row justify-center items-end gap-8 md:gap-16 w-full relative">

                    {/* Left Phone: Value Your Practice */}
                    <div className="flex flex-col items-center gap-6 relative z-10 transform translate-y-0 md:translate-y-10">
                        <h3 className="font-bold text-xl text-[#3A643B]">Value Your Practice</h3>
                        <div className="w-[260px] h-[520px] bg-black rounded-[40px] p-3 shadow-2xl border-[6px] border-gray-800 relative overflow-hidden bg-white">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-xl z-20"></div>

                            <div className="h-full bg-white rounded-[32px] overflow-hidden flex flex-col p-4 pt-10">
                                <div className="flex items-center gap-4 mb-6">
                                    <span className="material-icons-outlined text-sm">arrow_back</span>
                                    <span className="font-bold text-lg">Consultation Fee</span>
                                    <span className="material-icons-outlined ml-auto text-sm">lock</span>
                                </div>

                                <div className="flex gap-2 mb-6">
                                    <button className="flex-1 py-2 bg-green-50 text-green-700 text-xs font-bold rounded-lg border border-green-200">Call</button>
                                    <button className="flex-1 py-2 bg-white text-gray-500 text-xs rounded-lg border border-gray-200">Video</button>
                                    <button className="flex-1 py-2 bg-white text-gray-500 text-xs rounded-lg border border-gray-200">Chat</button>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs font-bold text-gray-700 block mb-1">Duration (in mins)</label>
                                        <input type="text" value="1 min" readOnly className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-sm" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-gray-700 block mb-1">Amount</label>
                                        <input type="text" placeholder="eg. 500" className="w-full bg-white border border-gray-200 rounded p-2 text-sm" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-gray-700 block mb-1">Currency</label>
                                        <select className="w-full bg-white border border-gray-200 rounded p-2 text-sm text-gray-500">
                                            <option>Please select your currency</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="mt-auto flex gap-3">
                                    <button className="flex-1 bg-black text-white text-xs py-3 rounded-lg">Save</button>
                                    <button className="flex-1 bg-gray-100 text-gray-700 text-xs py-3 rounded-lg">Cancel</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col-reverse md:flex-col items-center gap-6 relative z-20 -mt-10 md:mt-0">
                        <div className="w-[262px] md:w-[280px] h-[560px] bg-black rounded-[45px] p-3 shadow-2xl border-[6px] border-gray-800 relative overflow-hidden bg-white">
                            {/* Notch */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-xl z-20"></div>

                            {/* Screen Content - Appointments */}
                            <div className="h-full bg-gray-50 rounded-[35px] overflow-hidden flex flex-col pt-10">
                                <div className="px-5 mb-4 flex justify-between items-center">
                                    <h2 className="text-xl font-bold text-black">Appointments</h2>
                                    <span className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                                        <span className="material-icons-outlined text-sm">open_in_full</span>
                                    </span>
                                </div>

                                <div className="px-4 space-y-3 overflow-y-auto pb-4 no-scrollbar">
                                    {[1, 2, 3].map((_, i) => (
                                        <div key={i} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h4 className="font-bold text-sm text-black">Alana See</h4>
                                                    <p className="text-[10px] text-gray-500">Hairfall</p>
                                                    <span className="text-[9px] text-orange-500 font-bold bg-orange-50 px-1.5 py-0.5 rounded">Booked: Paid</span>
                                                </div>
                                                <span className="material-icons-outlined text-gray-300 text-sm">more_horiz</span>
                                            </div>
                                            <div className="flex gap-2 text-[10px] text-gray-500 mb-3">
                                                <span className="px-2 py-1 bg-gray-100 rounded">Tue, 23/04/2024</span>
                                                <span className="px-2 py-1 bg-gray-100 rounded">10:30 AM</span>
                                            </div>
                                            <div className="flex gap-2">
                                                <button className="flex-1 bg-white border border-red-500 text-red-500 text-[10px] py-1.5 rounded-lg font-bold">Cancel</button>
                                                <button className="flex-1 bg-[#3A643B] text-white text-[10px] py-1.5 rounded-lg font-bold">Start Chat</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Bottom Nav */}
                                <div className="mt-auto bg-black text-white p-4 flex justify-between items-center px-8 rounded-t-2xl">
                                    <span className="material-icons-outlined text-green-400">home</span>
                                    <span className="material-icons-outlined text-gray-500">calendar_today</span>
                                    <span className="material-icons-outlined text-gray-500">chat</span>
                                    <span className="material-icons-outlined text-gray-500">person</span>
                                </div>
                            </div>
                        </div>
                        <h3 className="font-bold text-xl mt-9 md:mt-0 text-[#3A643B]">Today's Healing Journey</h3>
                    </div>

                    <div className="flex flex-col items-center gap-6 relative z-10 transform translate-y-0 md:translate-y-10">
                        <h3 className="font-bold text-xl text-[#3A643B]">Consultation Details</h3>
                        <div className="w-[260px] h-[520px] bg-black rounded-[40px] p-3 shadow-2xl border-[6px] border-gray-800 relative overflow-hidden bg-white">
                            
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-xl z-20"></div>

                           
                            <div className="h-full bg-white rounded-[32px] overflow-hidden flex flex-col pt-10">
                                <div className="px-4 border-b border-gray-100 pb-3">
                                    <h2 className="text-lg font-bold text-center">Appointment Details</h2>
                                </div>

                                <div className="p-4 flex flex-col items-center border-b border-gray-50">
                                    <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop" className="w-16 h-16 rounded-full object-cover mb-2" alt="Patient" />
                                    <span className="text-[10px] text-gray-400">Patient Name: <strong className="text-black">DEEPAK PAWAKA</strong></span>
                                </div>

                                <div className="flex-1 overflow-y-auto">
                                    {['Appointment Details', 'Symptom Details', 'Coupon Details', 'Booking Details', 'Medical Reports', 'Add Prescription'].map((item) => (
                                        <div key={item} className="p-4 border-b border-gray-50 flex justify-between items-center hover:bg-gray-50 cursor-pointer">
                                            <span className="text-xs font-bold text-gray-700">{item}</span>
                                            <span className="material-icons-outlined text-gray-400 text-sm">chevron_right</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

               
                <div className="mt-20">
                    <button className="bg-[#3A643B] hover:bg-[#2F5233] text-white text-lg font-bold px-12 py-4 rounded-xl shadow-xl transition-all hover:scale-105 cursor-pointer">
                        Join Now
                    </button>
                </div>
            </div>
        </section>
    );
};

export default AppShowcaseSection;
