import React from 'react';

const SmartWalletSection = () => {
    return (
        <section className="bg-white py-20 px-4 md:px-16 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24">

                
                <div className="w-full md:w-1/2 space-y-6 order-2 md:order-1">
                    <h2 className="font-sans text-3xl md:text-4xl font-bold text-[#3A643B]">
                        Smart Wallet
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
                        We understand the need for seamless transactions. With Amrutam Wallet, you can easily withdraw payments, and for your security, a one-time password is sent to your registered mobile number during withdrawals.
                    </p>
                </div>

                
                <div className="w-full md:w-1/2 relative h-[450px] flex justify-center items-center order-1 md:order-2">
                
                    <div className="absolute w-[350px] h-[350px] bg-[#FFF7E2] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"></div>

                    <div className="absolute top-[20%] left-[20%] bg-[#DCE6DC] w-16 h-16 rounded-full flex items-center justify-center z-10 animate-bounce-slow">
                        <span className="material-icons-outlined text-[#3A643B] text-3xl">account_balance_wallet</span>
                    </div>

                    
                    <div className="absolute top-10 right-0 md:right-10 bg-white p-5 rounded-2xl shadow-xl z-20 w-[280px] animate-float">
                        <h4 className="font-bold text-sm text-black mb-3">Recent Withdrawals</h4>
                        <div className="flex justify-between items-center bg-gray-50 rounded-lg p-3">
                            <div>
                                <p className="font-semibold text-xs text-black">28th July 2024</p>
                                <p className="text-[10px] text-gray-400">Money Withdrawal</p>
                            </div>
                            <div className="flex items-center">
                                <span className="font-bold text-sm text-gray-800 mr-2">₹ 44,000.00</span>
                                <span className="material-icons-outlined text-gray-400 text-xs">chevron_right</span>
                            </div>
                        </div>
                    </div>

                   
                    <div className="absolute bottom-10 left-0 md:left-10 bg-white p-6 rounded-2xl shadow-xl z-20 w-[260px] animate-float-delayed">
                        <div className="flex justify-between items-center mb-4">
                            <div>
                                <p className="text-[10px] font-medium text-gray-500">Amrutam Account</p>
                                <p className="text-xl font-bold text-black mt-1">₹ 12,000.00</p>
                            </div>
                            <span className="material-icons-outlined text-gray-400 text-base">chevron_right</span>
                        </div>

                        <button className="w-full bg-[#3A643B] hover:bg-green-800 text-white text-xs font-semibold py-2.5 rounded-lg shadow-md transition-colors">
                            Request Withdrawal
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default SmartWalletSection;
