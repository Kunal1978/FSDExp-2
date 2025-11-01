import { useState, useEffect, useRef } from 'react'

/**
 * Custom hook to observe when an element enters the viewport
 * @param {Object} options - IntersectionObserver options
 * @returns {Array} [ref, isIntersecting] - ref to attach to element, boolean if intersecting
 */
export const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [hasIntersected, setHasIntersected] = useState(false)
  const elementRef = useRef(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting)
      if (entry.isIntersecting && !hasIntersected) {
        setHasIntersected(true)
      }
    }, {
      threshold: 0.1,
      ...options
    })

    observer.observe(element)

    // Cleanup
    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [options.threshold, hasIntersected])

  return [elementRef, isIntersecting, hasIntersected]
}

