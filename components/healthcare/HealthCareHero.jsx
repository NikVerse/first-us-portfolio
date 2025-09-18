"use client"
import React, { useEffect, useRef } from 'react'
import styles from '@/styles/healthcare/HealthCareHero.module.scss'
import GsapFadeIn from '@/components/animations/GsapFadeIn'
import analyticsImg from '@/public/assets/healthcare/healthcareHero.png'
import Image from 'next/image' 


const HealthCareHero = () => {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    let animationId

    // Set canvas size
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect()
      canvas.width = rect.width
      canvas.height = rect.height
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Medical network nodes and connections
    const nodes = []
    const connections = []
    const nodeCount = 40
    const maxDistance = 120

    // Initialize nodes with healthcare-themed colors
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.4 + 0.3,
        color: Math.random() > 0.7 ? 'rgba(0, 168, 204, ' : 'rgba(0, 168, 204, '
      })
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update and draw nodes
      nodes.forEach(node => {
        // Update position
        node.x += node.vx
        node.y += node.vy

        // Bounce off edges
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1

        // Keep nodes in bounds
        node.x = Math.max(0, Math.min(canvas.width, node.x))
        node.y = Math.max(0, Math.min(canvas.height, node.y))

        // Draw node
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fillStyle = `${node.color}${node.opacity})`
        ctx.fill()
      })

      // Draw connections
      connections.length = 0
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * 0.2
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(0, 255, 136, ${opacity})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [])

  return (
    <div className={styles.heroContainer} ref={containerRef}>
      {/* Animated Background Canvas */}
      <canvas
        ref={canvasRef}
        className={styles.backgroundCanvas}
      />

      {/* Background Elements */}
      <div className={styles.backgroundElements}>
        <div className={styles.gridOverlay}></div>
        {/* <div className={styles.glowOrb1}></div> */}
        {/* <div className={styles.glowOrb2}></div> */}
        <div className={styles.scanLine}></div>
      </div>

      {/* Main Content */}
      <div className={styles.heroContent}>
        <div className={styles.textSection}>

          <GsapFadeIn effect="slide-up" duration={1} delay={0.4}>
            <h1 className={styles.heroTitle}>
              Transforming Healthcare with
            </h1>
            <h1 className={`${styles.heroTitle} textGradient`}> Smart IT Solution</h1>
          </GsapFadeIn>

          <GsapFadeIn effect="slide-up" duration={1} delay={0.6}>
            <p className={styles.heroDescription}>
              Empowering hospitals, clinics, and healthcare providers with secure,
              scalable, and intelligent technology that improves patient outcomes
              and streamlines operations. {/* HMR Test - This should update instantly! */}
            </p>
          </GsapFadeIn>

          <GsapFadeIn effect="slide-up" duration={1} delay={0.8}>
            <div className={styles.ctaSection}>
              <button className={styles.primaryCta}>
                <span>Get in Touch</span>
                <div className={styles.ctaIcon}>→</div>
              </button>
              <button className={styles.secondaryCta}>
                <span>Explore Solutions</span>
              </button>
            </div>
          </GsapFadeIn>

          {/* <GsapFadeIn effect="slide-up" duration={1} delay={1}>
            <div className={styles.statsSection}>
              <div className={styles.stat}>
                <div className={styles.statNumber}>500+</div>
                <div className={styles.statLabel}>Healthcare Clients</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNumber}>99.9%</div>
                <div className={styles.statLabel}>Uptime Guarantee</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNumber}>24/7</div>
                <div className={styles.statLabel}>Support Available</div>
              </div>
            </div>
          </GsapFadeIn> */}
        </div>

        <div className={styles.visualSection}>
          <GsapFadeIn effect="slide-left" duration={1.2} delay={1}>
            <Image src={analyticsImg} alt='img' width={1650} height={1650} />
          </GsapFadeIn>
        </div>
      </div>
    </div>
  )
}

export default HealthCareHero

