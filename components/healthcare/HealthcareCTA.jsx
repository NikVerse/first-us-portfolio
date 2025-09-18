"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import styles from "@/styles/healthcare/HealthcareCTA.module.scss";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const HealthcareCTA = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const buttonsRef = useRef(null);
  const backgroundRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const buttons = buttonsRef.current;
    const background = backgroundRef.current;

    if (!section || !content || !buttons || !background) return;

    // Set initial states
    gsap.set([content, buttons], { opacity: 0, y: 50 });
    gsap.set(background.children, { opacity: 0, scale: 0.8 });

    // Create timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    });

    // Animate content
    tl.to(content, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
    })
      .to(
        buttons,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.4"
      )
      .to(
        background.children,
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power2.out",
        },
        "-=0.8"
      );

    // Floating animations for background elements
    gsap.to(`.${styles.floatingElement}`, {
      y: "random(-20, 20)",
      x: "random(-10, 10)",
      rotation: "random(-5, 5)",
      duration: "random(3, 6)",
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: {
        amount: 2,
        from: "random",
      },
    });

    // Pulsing glow animation
    gsap.to(`.${styles.pulsingGlow}`, {
      opacity: "random(0.3, 0.8)",
      scale: "random(0.9, 1.1)",
      duration: "random(2, 4)",
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: {
        amount: 1.5,
        from: "random",
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section className={styles.ctaSection} ref={sectionRef}>
      {/* Healthcare Background Elements */}
      <div className={styles.backgroundElements} ref={backgroundRef}>
        <div className={`${styles.medicalGrid} ${styles.floatingElement}`}></div>
        <div
          className={`${styles.healthOrb1} ${styles.floatingElement} ${styles.pulsingGlow}`}
        ></div>
        <div
          className={`${styles.healthOrb2} ${styles.floatingElement} ${styles.pulsingGlow}`}
        ></div>
        <div
          className={`${styles.healthOrb3} ${styles.floatingElement} ${styles.pulsingGlow}`}
        ></div>
        <div
          className={`${styles.heartbeatLines} ${styles.floatingElement}`}
        ></div>
        <div
          className={`${styles.dnaPattern} ${styles.floatingElement}`}
        ></div>
      </div>

      {/* Main Content */}
      <div className={styles.container}>
        <div className={styles.ctaContent} ref={contentRef}>

          <h2 className={styles.ctaTitle}>
            <span className={styles.gradientText}>Transform your healthcare </span>
            with smart IT solutions.
          </h2>

          <p className={styles.ctaDescription}>
            Let's build the future of healthcare technology together. Get started with a free consultation.
          </p>

          <div className={styles.ctaButtons} ref={buttonsRef}>
            <Link href="/contact" className={styles.primaryButton}>
              <span className={styles.buttonText}>Get Free Consultation</span>
              <div className={styles.buttonGlow}></div>
              <svg
                className={styles.buttonIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14" />
                <path d="M12 5l7 7-7 7" />
              </svg>
            </Link>

            <Link href="/services" className={styles.secondaryButton}>
              <span className={styles.buttonText}>View All Services</span>
              <svg
                className={styles.buttonIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className={styles.trustIndicators}>
            <div className={styles.trustItem}>
              <span className={styles.trustNumber}>100%</span>
              <span className={styles.trustLabel}>HIPAA Compliant</span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustNumber}>24/7</span>
              <span className={styles.trustLabel}>Support</span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustNumber}>200+</span>
              <span className={styles.trustLabel}>Projects Delivered</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthcareCTA;
