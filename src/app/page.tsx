"use client"

import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import TestimonialSection from '@/components/TestimonialSection';
import Footer from '@/components/Footer';
import WelcomeModal from '@/components/WelcomeModal';

export default function Home() {
    return (
        <div className="min-h-screen bg-background">
            <WelcomeModal />
            <Header />
            <main>
                <HeroSection />
                <FeaturesSection />
                <TestimonialSection />
            </main>
            <Footer />
        </div>
    );
}
