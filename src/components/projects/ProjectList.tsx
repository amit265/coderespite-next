'use client'

import { useState, useEffect, useRef } from 'react'
import { ProjectCard } from '@/components/ui/ProjectCard'
import clsx from 'clsx'
import type { ProjectsData } from '@/lib/types'

interface ProjectListProps {
  projectsData: ProjectsData
}

export function ProjectList({ projectsData }: ProjectListProps) {
  const categories = Object.keys(projectsData).filter(
    (k) => (projectsData[k]?.length || 0) > 0
  )
  const [activeCategory, setActiveCategory] = useState(categories[0] || '')
  const isScrollingRef = useRef(false)

  useEffect(() => {
    if (categories.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrollingRef.current) return
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveCategory(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0,
      }
    )

    categories.forEach((cat) => {
      const el = document.getElementById(cat)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [categories])

  const scrollToCategory = (id: string) => {
    const element = document.getElementById(id)
    if (!element) return
    isScrollingRef.current = true
    setActiveCategory(id)

    const offset = 120
    const elementPosition = element.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.pageYOffset - offset

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    })

    setTimeout(() => {
      isScrollingRef.current = false
    }, 800)
  }

  const formatLabel = (category: string) =>
    category === 'mobile'
      ? 'React Native'
      : category === 'next'
      ? 'Next.js'
      : category.charAt(0).toUpperCase() + category.slice(1)

  return (
    <div className="flex flex-col gap-12">
      <nav
        aria-label="Project Categories"
        className="sticky top-16 z-20 py-3 bg-background/95 backdrop-blur-md border-b border-muted -mx-4 px-4 overflow-x-auto"
      >
        <ul className="flex items-center gap-2 min-w-max">
          {categories.map((category) => (
            <li key={category}>
              <button
                type="button"
                onClick={() => scrollToCategory(category)}
                className={clsx(
                  'px-4 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap border cursor-pointer',
                  activeCategory === category
                    ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                    : 'bg-secondary/50 text-muted-foreground border-transparent hover:border-muted hover:text-foreground'
                )}
              >
                {formatLabel(category)} ({projectsData[category]?.length || 0})
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-col gap-20 mt-2">
        {categories.map((category) => {
          const items = projectsData[category] || []
          return (
            <section key={category} id={category} className="scroll-mt-32">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-2xl font-bold tracking-tight">
                  {formatLabel(category)}
                </h2>
                <div className="flex-1 h-px bg-muted" />
                <span className="text-xs text-muted-foreground font-mono">
                  {items.length} projects
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((project) => (
                  <ProjectCard key={project.id} {...project} />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
