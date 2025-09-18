import { MainNavbar } from "@/components/common/Navbar";
import HealthCareHero from "@/components/healthcare/HealthCareHero";
import Stats from "@/components/healthcare/Stats";
import HealthcareServices from "@/components/healthcare/HealthcareServices";
import React from "react";
import Footer from "@/components/common/Footer";
import WhyUs from "@/components/healthcare/WhyUs";
import HealthcareCTA from "@/components/healthcare/HealthcareCTA";

const page = () => {
  return (
    <div>
      <MainNavbar />
      <HealthCareHero />
      <Stats />
      <HealthcareServices />
      <WhyUs />
      <HealthcareCTA />
      <Footer />
    </div>
  );
};

export default page;
