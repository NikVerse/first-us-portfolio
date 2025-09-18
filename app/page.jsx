"use client";
import { MainNavbar } from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import HeroSection from "@/components/landingpage/HeroSection";
import PerformanceOptimizer from "@/components/animations/PerformanceOptimizer";
import Services from "@/components/landingpage/Services";
import ImageScroll from "@/components/landingpage/ImageScroll";
import Testimonials from "@/components/landingpage/Testimonials";
import LandingAbout from "@/components/landingpage/LandingAbout";

export default function Home() {
  return (
    <div className="relative">
      <MainNavbar />
      <PerformanceOptimizer>
        <HeroSection />
        <ImageScroll />
        <LandingAbout />
        <Services />
        <Testimonials />
        <Footer />
      </PerformanceOptimizer>
    </div>
  );
}
