import React from 'react';

const JoinCircleSection = () => {
    const steps = [
        {
            title: "Step 1: Get your referral code",
            desc: "Contact us to receive your unique referral code."
        },
        {
            title: "Step 2: Register on Amrutam",
            desc: "Sign up on the Amrutam Doctors app or website to join our specialist network."
        },
        {
            title: "Step 3: Complete KYC",
            desc: "Fill in your details and upload the required documents for verification."
        },
        {
            title: "Step 4: Start consulting",
            desc: "Once verified, begin offering consultations and helping patients."
        }
    ];

    return (
        <section className="bg-[#FFF7E2] py-20 px-4 md:px-16 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="font-sans text-4xl font-bold text-[#3A643B] mb-2">Join Our Circle of Care</h2>
                    <p className="text-gray-600">Becoming a part of Amrutam is simple</p>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-16">
                    
                    <div className="w-full lg:w-1/2 space-y-6">
                        {steps.map((step, index) => (
                            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-transparent hover:border-green-100 transition-colors">
                                <h3 className="font-bold text-lg text-[#3A643B] mb-2">{step.title}</h3>
                                <p className="text-gray-600 text-sm">{step.desc}</p>
                            </div>
                        ))}
                    </div>

                    
                    <div className="w-full lg:w-1/2 relative flex justify-center">
                        
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#FBEEC1] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] z-0"></div>

                        
                        <div className="relative z-10 w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200">
                            
                            <div className="bg-gray-100 p-3 flex items-center gap-2 border-b border-gray-200">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                                </div>
                                <div className="flex-1 bg-white mx-4 rounded-md h-6"></div>
                            </div>

                          
                            <div className="p-0 relative">
                                
                                <div className="bg-gray-50 h-[300px] w-full flex flex-col items-center pt-8 opacity-50 blur-[1px]">
                                    <div className="text-2xl font-bold text-[#3A643B] mb-4">AMRUTAM</div>
                                    <div className="flex gap-4 mb-8">
                                        <div className="h-2 w-16 bg-gray-300 rounded"></div>
                                        <div className="h-2 w-16 bg-gray-300 rounded"></div>
                                        <div className="h-2 w-16 bg-gray-300 rounded"></div>
                                    </div>
                                </div>

                                
                                <div className="absolute inset-0 bg-black/10 flex items-center justify-center p-4">
                                    <div className="bg-[#FFFDF5] w-full max-w-md rounded-lg shadow-xl p-6 relative">
                                        
                                        <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                                            <span className="material-icons-outlined">close</span>
                                        </button>

                                        <h3 className="font-bold text-xl text-[#3A643B] mb-6">Become An Amrutam Doctor</h3>

                                        <div className="flex gap-6">
                                            <div className="w-1/3">
                                                <img src="https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover rounded-lg shadow-md" alt="Herbs" />
                                            </div>
                                            <div className="w-2/3 space-y-3">
                                                <input type="text" placeholder="Name" className="w-full border-b border-gray-300 p-1 text-sm bg-transparent focus:outline-none focus:border-[#3A643B]" />
                                                <input type="email" placeholder="Email" className="w-full border-b border-gray-300 p-1 text-sm bg-transparent focus:outline-none focus:border-[#3A643B]" />
                                                <input type="text" placeholder="Mobile" className="w-full border-b border-gray-300 p-1 text-sm bg-transparent focus:outline-none focus:border-[#3A643B]" />
                                                <button className="bg-[#3A643B] text-white text-xs px-4 py-2 rounded-md mt-2 w-full">Send Message</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JoinCircleSection;
