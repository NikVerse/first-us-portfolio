import React from "react";
import styles from "@/styles/healthcare/WhyUs.module.scss";
import { FeaturesSectionWithHoverEffects } from "../ui/feature-section-with-hover-effects";
import {
  IconUsers,
  IconCode,
  IconShield,
  IconTrendingUp,
} from "@tabler/icons-react";

const features = [
    {
      title: "Compliance First",
      description:
        "HIPAA, GDPR, and regional regulations covered.",
      icon: <IconUsers />,
    },
    {
      title: "Proven Expertise",
      description:
        "Decade-long healthcare domain knowledge.",
      icon: <IconCode />,
    },
    {
      title: "Patient Data Security",
      description:
        "Zero compromise on privacy & protection.",
      icon: <IconShield />,
    },
    {
      title: "Partner for Growth",
      description: "Supporting hospitals from setup to scale.",
      icon: <IconTrendingUp />,
    },
  ];

const WhyUs = () => {
  return (
    <div className={`relative w-full ${styles.mainContainer}`}>
      <div className={styles.container}>
        <div className={styles.titleContainer}>
          <h2 className="textGradient">
            Healthcare IT, Built on Trust and Innovation
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Healthcare is unique — it demands precision, trust, and compliance
            at every step. Our dedicated IT solutions are designed to help
            healthcare providers stay secure, scalable, and future-ready while
            focusing on what truly matters :{" "}
            <span className="textGradient"> patient care.</span>
          </p>
        </div>
        <div className={styles.infoContainer}>
          <FeaturesSectionWithHoverEffects features={features} />
        </div>
      </div>
    </div>
  );
};

export default WhyUs;
