import React from 'react';

const Hero = () => {
    return (
        <section className="relative px-4 md:px-16 pb-20 pt-10 overflow-hidden">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

                
                <div className="space-y-8 z-10 relative">
                    <p className="text-[#474747] text-xl font-medium tracking-wide">Namaste, Welcome to Amrutam</p>

                    <h2 className="font-sans text-4xl md:text-5xl lg:text-6xl font-bold text-black leading-[1.15]">
                        Join Amrutam <br />
                        <span className="text-primary mt-2 inline-block">Grow Your Practice</span>
                    </h2>

                    <p className="text-[#474747] text-lg max-w-lg leading-relaxed font-medium">
                        Connect with more patients, set your own schedule, and grow your Ayurvedic practice effortlessly.
                    </p>

                    <div className="pt-4">
                        <button
                            onClick={() => alert("Registration form opening...")}
                            className="bg-primary hover:bg-[#2F5233] text-white text-xl font-semibold px-12 py-4 rounded-[12px] shadow-xl transition-all hover:shadow-2xl hover:scale-105 cursor-pointer"
                        >
                            Join Now
                        </button>
                    </div>

                    <div className="flex gap-16 pt-10">
                        <div className="relative pl-6 border-l-4 border-primary/30">
                            <h4 className="text-4xl font-bold text-black mb-1">500+</h4>
                            <p className="text-[#474747] text-base font-medium leading-tight">Average Active <br /> Users</p>
                        </div>
                        <div className="relative pl-6 border-l-4 border-primary/30">
                            <h4 className="text-4xl font-bold text-black mb-1">40+</h4>
                            <p className="text-[#474747] text-base font-medium leading-tight">Average daily <br /> free calls</p>
                        </div>
                    </div>
                </div>

                
                <div className="relative flex justify-center items-center h-[500px] md:h-[600px]">
                    
                    <svg className="absolute w-[130%] h-[130%] text-[#DCE6DC] -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-70" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                        <path fill="currentColor" d="M41.8,-71.4C54.4,-65.3,65.3,-55.8,73.5,-44.3C81.8,-32.8,87.4,-19.4,85.6,-6.6C83.8,6.1,74.5,18.3,64.4,29.3C54.3,40.3,43.4,50.1,31.4,56.9C19.4,63.7,6.3,67.5,-7.2,68.9C-20.7,70.3,-34.5,69.2,-46.8,62.2C-59.1,55.2,-69.8,42.2,-74.6,28C-79.4,13.8,-78.3,-1.7,-72.7,-15.1C-67.1,-28.5,-57,-39.8,-45.8,-46.8C-34.6,-53.8,-22.3,-56.4,-10.3,-58.5C1.7,-60.7,13.7,-62.3,29.2,-77.5L41.8,-71.4Z" transform="translate(100 100)" />
                    </svg>

                    
                    <div className="relative z-10 w-[90%] md:w-[85%] aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl border-4 border-white/40">
                        <img
                            src="https://i.ibb.co/RG45BrgR/banner.jpg"
                            className="w-full h-full object-cover"
                            alt="Amrutam Doctors Team"
                        />
                    </div>

                    
                    <div className="absolute top-[10%] right-[0%] md:-right-4 bg-[#F4DEAA] w-20 h-20 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] z-20 animate-float flex items-center justify-center border-4 border-white">
                        <span className="material-icons-outlined text-[#3A643B] text-4xl">self_improvement</span>
                    </div>

                    
                    <div className="absolute bottom-[20%] right-[5%] bg-[#F4DEAA] w-16 h-16 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] z-20 animate-float-delayed flex items-center justify-center border-4 border-white">
                        <span className="material-icons-outlined text-[#3A643B] text-3xl">calendar_today</span>
                    </div>

                    
                    <div className="absolute bottom-[10%] left-[5%] bg-[#F4DEAA] w-24 h-24 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] z-20 animate-float flex items-center justify-center border-4 border-white">
                        <span className="material-icons-outlined text-[#3A643B] text-5xl">spa</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
