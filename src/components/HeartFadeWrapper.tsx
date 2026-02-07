// src/components/HeartFadeWrapper.tsx
'use client'

import React, { useEffect, useState } from 'react'

type Heart = {
  size: number
  left: number
  top: number
  delay: number
  duration: number
  opacity: number
}

type HeartFadeWrapperProps = {
  children: React.ReactNode
  heartCount?: number
}

const HeartFadeWrapper: React.FC<HeartFadeWrapperProps> = ({
  children,
  heartCount = 80,
}) => {
  const [hearts, setHearts] = useState<Heart[]>([])

  useEffect(() => {
    const generatedHearts = Array.from({ length: heartCount }).map(() => ({
      size: Math.floor(Math.random() * 10) + 6,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 6,
      duration: Math.random() * 4 + 3,
      opacity: Math.random() * 0.5 + 0.4,
    }))

    setHearts(generatedHearts)
  }, [heartCount])

  return (
    <div className="relative w-full min-h-screen bg-pink-200 overflow-hidden">

      {/* Hearts */}
      {hearts.map((heart, i) => (
        <span
          key={i}
          className="absolute heart-float text-pink-500 pointer-events-none"
          style={{
            left: `${heart.left}%`,
            top: `${heart.top}%`,
            fontSize: `${heart.size}px`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            opacity: heart.opacity,
          }}
        >
          ♥
        </span>
      ))}

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        {children}
      </div>

    </div>
  )
}

export default HeartFadeWrapper
