import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#FFF7E2]">
            
            <div className="max-w-7xl mx-auto px-4 md:px-16 py-20">
                <div className="text-center mb-12">
                    <h2 className="font-sans text-3xl md:text-4xl font-bold text-[#3A643B] mb-4">Let's Connect</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        We're here to help you on your wellness journey. Reach out to us for any questions, product inquiries, or personalized advice.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 items-stretch">
                    
                    <div className="w-full lg:w-1/3">
                        <div className="h-full min-h-[400px] rounded-[30px] overflow-hidden shadow-lg relative group">
                            <img
                                src="https://images.unsplash.com/photo-1610348725531-843dff563e2c?q=80&w=600&auto=format&fit=crop"
                                alt="Ayurvedic Ingredients"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                        </div>
                    </div>

                    
                    <div className="w-full lg:w-2/3 bg-transparent p-4">
                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="relative">
                                    <label className="block text-xs font-bold text-[#3A643B] mb-1">Your Name</label>
                                    <input
                                        type="text"
                                        defaultValue="Vikas Kumar"
                                        className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#3A643B] text-gray-700 placeholder-gray-400"
                                    />
                                </div>
                                <div className="relative">
                                    <label className="block text-xs font-bold text-[#3A643B] mb-1">Your Contact Number</label>
                                    <input
                                        type="text"
                                        defaultValue="8743414476"
                                        className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#3A643B] text-gray-700 placeholder-gray-400"
                                    />
                                </div>
                            </div>

                            <div className="relative">
                                <label className="block text-xs font-bold text-[#3A643B] mb-1">Your Email</label>
                                <input
                                    type="email"
                                    defaultValue="vikass@gmail.com"
                                    className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#3A643B] text-gray-700 placeholder-gray-400"
                                />
                            </div>

                            <div className="relative">
                                <label className="block text-xs font-bold text-[#3A643B] mb-1">Message (Optional)</label>
                                <textarea
                                    defaultValue="I want to On-board as a Doctor"
                                    rows="1"
                                    className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#3A643B] text-gray-700 placeholder-gray-400 resize-none"
                                ></textarea>
                            </div>

                            <div className="pt-4">
                                <button type="submit" className="bg-[#3A643B] hover:bg-[#2F5233] text-white font-bold py-3.5 px-8 rounded-lg shadow-lg transition-transform hover:scale-105">
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            
            <div className="bg-[#e4eed8]/60 py-16 px-4 md:px-16 text-[#3A4743]">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                   
                    <div className="space-y-6">
                        <h3 className="font-display text-2xl font-bold text-[#3A643B] tracking-widest">AMRUTAM</h3>

                        <div>
                            <h4 className="font-bold text-[#3A643B] text-lg mb-4">Get in touch</h4>
                            <div className="space-y-3 text-sm md:text-base font-medium text-gray-700">
                                <p>support@amrutam.global</p>
                                <p className="leading-relaxed">
                                    Amrutam Pharmaceuticals Pvt Ltd.,<br />
                                    chitragupt ganj, Nai Sadak, Lashkar,<br />
                                    Gwalior - 474001
                                </p>
                                <p>+91 9713171999</p>
                            </div>
                        </div>
                    </div>

                    
                    <div className="lg:col-start-3">
                        <h4 className="font-bold text-[#3A643B] text-lg mb-6">Information</h4>
                        <ul className="space-y-3 text-sm md:text-base font-medium text-gray-600">
                            <li><a href="#" className="hover:text-[#3A643B] transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-[#3A643B] transition-colors">Terms and Conditions</a></li>
                            <li><a href="#" className="hover:text-[#3A643B] transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-[#3A643B] transition-colors">Privacy Policy for Mobile App</a></li>
                            <li><a href="#" className="hover:text-[#3A643B] transition-colors">Shipping and Return Policy</a></li>
                            <li><a href="#" className="hover:text-[#3A643B] transition-colors">International Delivery</a></li>
                            <li><a href="#" className="hover:text-[#3A643B] transition-colors">For Business, Hotels and Resorts</a></li>
                        </ul>
                    </div>

                    
                    <div>
                        <h4 className="font-bold text-[#3A643B] text-lg mb-6">Follow Us</h4>
                        <div className="flex gap-4">
                            {['facebook', 'instagram', 'youtube_searched_for', 'twitter', 'linkedin', 'pinterest'].map((icon) => (
                                <a key={icon} href="#" className="w-10 h-10 bg-[#3A643B] rounded-full flex items-center justify-center text-white hover:bg-[#2F5233] transition-colors shadow-sm">
                                    
                                    {icon === 'facebook' && <span className="font-bold text-lg">f</span>}
                                    {icon === 'instagram' && <span className="font-bold text-lg">in</span>}
                                    {icon === 'twitter' && <span className="font-bold text-lg">tw</span>}
                                    {icon === 'linkedin' && <span className="font-bold text-lg">li</span>}
                                    {icon === 'pinterest' && <span className="font-bold text-lg">p</span>}
                                    {icon === 'youtube_searched_for' && <span className="material-icons-outlined">play_arrow</span>}
                                </a>
                            ))}
                        </div>
                       
                        {/* <div className="flex gap-3 mt-4 hidden">
                            
                        </div> */}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
