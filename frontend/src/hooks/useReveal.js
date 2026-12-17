import { useEffect, useRef, useState } from 'react'

// Возвращает видимость как состояние, чтобы класс добавлял React, а не classList.
export default function useReveal(dependencies = []) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setIsVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setIsVisible(true)
        observer.unobserve(element)
        observer.disconnect()
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
    // Зависимости нужны, когда элемент монтируется позже (например, пустой результат).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies)

  return { ref, isVisible }
}
