import React from 'react';
import Hero from '../components/Hero';
import Featured from '../components/Featured';
import FeaturesSection from '../components/FeaturesSection';
import ForumSection from '../components/ForumSection';
import SessionModeSection from '../components/SessionModeSection';
import SmartWalletSection from '../components/SmartWalletSection';
import FlexibleTimingSection from '../components/FlexibleTimingSection';
import JoinCircleSection from '../components/JoinCircleSection';
import AppShowcaseSection from '../components/AppShowcaseSection';
import Testimonials from '../components/Testimonials';
import FAQSection from '../components/FAQSection';
import DownloadAppSection from '../components/DownloadAppSection';

const LandingPage = () => {
    return (
        <main>
            <Hero />
            <Featured />
            <FeaturesSection />
            <ForumSection />
            <SessionModeSection />
            <SmartWalletSection />
            <FlexibleTimingSection />
            <JoinCircleSection />
            <AppShowcaseSection />
            <Testimonials />
            <FAQSection />
            <DownloadAppSection />
        </main>
    );
};

export default LandingPage;
