import React from "react";
import styles from "@/styles/healthcare/stats.module.scss";
import statsImg from "@/public/assets/healthcare/stats.jpg";
import Image from "next/image";

const Stats = () => {
  return (
    <div className={styles.container}>
      <div className={styles.imgContainter}>
        <Image src={statsImg} alt="img" />
      </div>
      <div className={styles.statNumbers}>
        <div>
          <div className={styles.statsGrid}>
            <h3 className="textGradient">200+</h3>
            <p>Healthcare Projects Delivered</p>
          </div>
          <div className={styles.statsGrid}>
            <h3 className="textGradient">10+</h3>
            <p>Years of Healthcare IT Expertise</p>
          </div>
        </div>
        <div>
          <div className={styles.statsGrid}>
            <h3 className="textGradient">100%</h3>
            <p>HIPAA & Compliance Ready</p>
          </div>
          <div className={styles.statsGrid}>
            <h3 className="textGradient">24/7</h3>
            <p>Global Support</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
