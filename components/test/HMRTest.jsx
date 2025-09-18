"use client"
import React, { useState } from 'react'

const HMRTest = () => {
  const [count, setCount] = useState(0)

  return (
    <div style={{ 
      position: 'fixed', 
      top: '10px', 
      right: '10px', 
      background: '#000', 
      color: '#00ff88', 
      padding: '10px', 
      borderRadius: '5px',
      zIndex: 9999,
      fontFamily: 'monospace'
    }}>
      <h3>✅ HMR Test Component - ALL ERRORS FIXED!</h3>
      <p>Count: {count}</p>
      <button 
        onClick={() => setCount(count + 1)}
        style={{ 
          background: '#00ff88', 
          color: '#000', 
          border: 'none', 
          padding: '5px 10px', 
          borderRadius: '3px',
          cursor: 'pointer'
        }}
      >
        Increment
      </button>
      <p style={{ fontSize: '12px', marginTop: '10px' }}>
        Last updated: {new Date().toLocaleTimeString()}
      </p>
    </div>
  )
}

export default HMRTest
