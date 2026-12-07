import { useEffect, useState } from 'react'

// Returns the id of the last <section id> whose top has passed the header.
export function useActiveSection(offset = 120) {
  const [active, setActive] = useState('home')

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const sections = document.querySelectorAll('main section[id]')
      let current = 'home'
      for (const section of sections) {
        if (section.getBoundingClientRect().top - offset <= 0) current = section.id
      }
      // The last section may never reach the top on tall screens.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1]?.id ?? current
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [offset])

  return active
}
