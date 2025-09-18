"use client";
import React from "react";
import styles from "@/styles/healthcare/HealthcareServices.module.scss";

const HealthcareServices = () => {
  const services = [
    {
      id: 1,
      title: "Health IT Strategy",
      description:
        "Roadmaps tailored for hospitals & clinics to optimize technology infrastructure and improve patient outcomes.",
      icon: "/assets/healthcare/services/strategy.png",
    },
    {
      id: 2,
      title: "EMR/EHR Implementation",
      description:
        "Secure electronic medical record systems designed to streamline healthcare workflows and enhance data accessibility.",
      icon: "/assets/healthcare/services/ehr.png",
    },
    {
      id: 3,
      title: "Cybersecurity in Healthcare",
      description:
        "Protect patient data with comprehensive security solutions ensuring HIPAA compliance and data integrity.",
      icon: "/assets/healthcare/services/cyber.png",
    },
    {
      id: 4,
      title: "System Integration",
      description:
        "Connect labs, pharmacies, insurance, and hospitals through seamless integration solutions for unified healthcare delivery.",
      icon: "/assets/healthcare/services/system.png",
    },
    {
      id: 5,
      title: "AI in Healthcare",
      description:
        "Predictive analytics and patient care automation powered by artificial intelligence to enhance medical decision-making.",
      icon: "/assets/healthcare/services/ai.png",
    },
    {
      id: 6,
      title: "Cloud & Infrastructure",
      description:
        "Scalable cloud solutions for telemedicine & remote care, ensuring reliable and secure healthcare delivery anywhere.",
      icon: "/assets/healthcare/services/cloud.png",
    },
  ];

  return (
    <section className={styles.servicesSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className="textGradient">Healthcare IT Services & Solutions</h2>
          <p className={styles.subtitle}>
            Comprehensive technology solutions designed specifically for
            healthcare providers
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service) => (
            <div key={service.id}>
              <div className={styles.card}>
                <img
                  src={service.icon}
                  alt={service.title}
                  width={64}
                  height={64}
                  className={styles.cardIcon}
                />
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardDescription}>
                    {service.description}
                  </p>
                </div>
              </div>

              <div className={styles.cardBelowTitle}>
                <p>{service.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthcareServices;
