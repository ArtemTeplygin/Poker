import { RefObject, useEffect, useRef, useState } from 'react'

const ANIMATION_DURATION = 2000
const COOLDOWN_DURATION = 5000

type UseCircleAnimationParams = {
  fromRef: RefObject<HTMLDivElement | null>
  toRef: RefObject<HTMLDivElement | null>
  circleRef: RefObject<HTMLDivElement | null>
}

export const useCircleAnimation = ({ fromRef, toRef, circleRef }: UseCircleAnimationParams) => {
  const animationFrameRef = useRef<number | null>(null)

  const cooldownIntervalRef = useRef<number | null>(null)

  const [isAnimating, setIsAnimating] = useState(false)

  const [timeLeft, setTimeLeft] = useState(0)

  const clearAnimation = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)

      animationFrameRef.current = null
    }
  }

  const clearCooldown = () => {
    if (cooldownIntervalRef.current) {
      clearInterval(cooldownIntervalRef.current)

      cooldownIntervalRef.current = null
    }
  }

  const finishAnimation = () => {
    if (circleRef.current) {
      circleRef.current.style.opacity = '0'
    }

    setIsAnimating(false)

    animationFrameRef.current = null
  }

  const startCooldown = () => {
    clearCooldown()

    const initialTime = COOLDOWN_DURATION / 1000

    setTimeLeft(initialTime)

    cooldownIntervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearCooldown()

          return 0
        }

        return prev - 1
      })
    }, 1000)
  }

  const startAnimation = () => {
    if (isAnimating || timeLeft > 0 || !fromRef.current || !toRef.current || !circleRef.current) {
      return
    }

    clearAnimation()

    setIsAnimating(true)

    startCooldown()

    const fromRect = fromRef.current.getBoundingClientRect()

    const startX = fromRect.left + fromRect.width / 2

    const startY = fromRect.top + fromRect.height / 2

    const startTime = performance.now()

    const animate = (currentTime: number) => {
      if (!toRef.current || !circleRef.current) {
        finishAnimation()

        return
      }

      const elapsed = currentTime - startTime

      const progress = Math.min(elapsed / ANIMATION_DURATION, 1)

      const toRect = toRef.current.getBoundingClientRect()

      const targetX = toRect.left + toRect.width / 2

      const targetY = toRect.top + toRect.height / 2

      const currentX = startX + (targetX - startX) * progress

      const currentY = startY + (targetY - startY) * progress

      circleRef.current.style.transform = `
        translate(-50%, -50%)
        translate(${currentX}px, ${currentY}px)
      `

      circleRef.current.style.opacity = '1'

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate)

        return
      }

      finishAnimation()
    }

    animationFrameRef.current = requestAnimationFrame(animate)
  }

  useEffect(() => {
    return () => {
      clearAnimation()
      clearCooldown()
    }
  }, [])

  return {
    isAnimating,
    timeLeft,
    startAnimation,
  }
}
