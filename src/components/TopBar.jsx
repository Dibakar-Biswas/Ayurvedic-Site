import React from 'react';

const TopBar = () => {
    return (
        <div className="bg-[#2e2e2e] text-white py-3 px-4 md:px-16 flex flex-col md:flex-row justify-between items-center relative">
            <div className="flex-1 text-center md:text-center mb-2 md:mb-0">
                <span className="text-sm md:text-base font-normal tracking-wide">Register Yourself As An Amrutam Doctor</span>
            </div>

            <div className="flex-none">
                <button
                    onClick={() => alert("Redirecting to Doctor Registration...")}
                    className="bg-primary hover:bg-[#2F5233] text-white px-6 py-2 rounded-[6px] text-sm font-medium transition-colors flex items-center shadow-lg cursor-pointer"
                >
                    <span className="material-icons-outlined text-lg mr-2">person_add</span>
                    Join Now
                </button>
            </div>
        </div>
    );
};

export default TopBar;
