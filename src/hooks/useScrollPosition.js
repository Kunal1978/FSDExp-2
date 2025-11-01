import { useState, useEffect } from 'react'

/**
 * Custom hook to track scroll position
 * @returns {Object} Object containing scrollY and scrollX values
 */
export const useScrollPosition = () => {
  const [scrollPosition, setScrollPosition] = useState({
    scrollY: 0,
    scrollX: 0
  })

  useEffect(() => {
    const updateScrollPosition = () => {
      setScrollPosition({
        scrollY: window.scrollY,
        scrollX: window.scrollX
      })
    }

    // Set initial scroll position
    updateScrollPosition()

    // Add scroll event listener
    window.addEventListener('scroll', updateScrollPosition, { passive: true })

    // Cleanup: remove event listener on unmount
    return () => {
      window.removeEventListener('scroll', updateScrollPosition)
    }
  }, []) // Empty dependency array means this runs once on mount

  return scrollPosition
}

