"use client";
import { FeaturesSectionWithHoverEffects } from "../ui/feature-section-with-hover-effects";
import styles from "@/styles/landingpage/InfoGrid.module.scss";
import GsapFadeIn from '@/components/animations/GsapFadeIn';
import {
  IconUsers,
  IconCode,
  IconShield,
  IconTrendingUp,
} from "@tabler/icons-react";

const features = [
    {
      title: "Build Your Tech Team",
      description:
        "Access top IT talent with flexible staffing solutions tailored to your business goals.",
      icon: <IconUsers />,
    },
    {
      title: "Develop Your Software",
      description:
        "Custom software and app development that drives efficiency and innovation.",
      icon: <IconCode />,
    },
    {
      title: "Secure Your Infrastructure",
      description:
        "End-to-end IT support, cloud services, and cybersecurity to protect and scale your business.",
      icon: <IconShield />,
    },
    {
      title: "Transform Your Business",
      description: "Strategic IT consulting and digital transformation services that future-proof your operations.",
      icon: <IconTrendingUp />,
    },
  ];


export default function InfoGrid() {
  return (
    <div className={`relative w-full ${styles.mainContainer}`}>
      <GsapFadeIn effect="zoom-in" duration={1} delay={0.3}>
        <div className="relative top-0 left-0 w-full">
          <FeaturesSectionWithHoverEffects features={features} />
        </div>
      </GsapFadeIn>
    </div>
  );
}
