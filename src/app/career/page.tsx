import Link from 'next/link'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { RelatedResources } from '@/components/seo/RelatedResources'
import { buildPageMetadata } from '@/lib/seo'
import { Compass, Sparkles, Milestone, ArrowRight, HelpCircle, Landmark } from 'lucide-react'

export const metadata = buildPageMetadata({
  title: 'Developer Career Center — Interview Prep, ATS Resume & Salary Guides',
  description:
    'Prepare for senior software engineering roles with AI mock interviews, Interview Q&A banks, ATS Resume Optimization, Engineering Roadmaps, and Salary Guides.',
  path: '/career',
  keywords: ['software engineer career', 'interview prep', 'ats resume checker', 'tech salary guide'],
})

const careerCards = [
  {
    title: 'AI Interview Coach (Full Suite)',
    description:
      'Dedicated conversational AI interview prep coach with tailored behavioral and technical feedback rounds.',
    href: '/interview-coach-ai',
    badge: 'Featured Suite',
    cta: 'Open Interview Coach',
    icon: Sparkles,
  },
  {
    title: 'Interactive Interview Simulator',
    description:
      'Run simulated Frontend (React/Next.js) or Distributed System Design technical loops with rubric feedback.',
    href: '/ai/interview-simulator',
    badge: 'AI Tool',
    cta: 'Launch Simulator',
    icon: Sparkles,
  },
  {
    title: 'Engineering Roadmaps',
    description:
      'Structured progression roadmaps for Senior Frontend, Backend, and Distributed Systems engineers.',
    href: '/career/roadmaps',
    badge: 'Roadmaps',
    cta: 'Explore Roadmaps',
    icon: Milestone,
  },
  {
    title: 'Interview Questions Bank',
    description:
      'Searchable Frontend, React, Next.js, SQL, Security, and System Design Q&A study cards.',
    href: '/career/interview-prep',
    badge: 'Q&A Bank',
    cta: 'Start Practice',
    icon: HelpCircle,
  },
  {
    title: 'ATS Resume Optimizer',
    description:
      'Analyze resume keyword match percentage, action verbs, and measurable metrics against target job descriptions.',
    href: '/career/resume-review',
    badge: 'ATS Audit',
    cta: 'Start Audit',
    icon: Sparkles,
  },
  {
    title: 'Engineering Salary & Finance Guides',
    description:
      'Compare base salary, equity, and total compensation across roles & regions, or model equity/savings in Finance Hub.',
    href: '/career/salary-guides',
    badge: 'Compensation',
    cta: 'View Guides',
    icon: Landmark,
  },
]

export default function CareerCenterPage() {
  return (
    <div className="space-y-12">
      <header className="space-y-4 max-w-3xl">
        <Breadcrumbs items={[{ name: 'Career Center', href: '/career' }]} />
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-700 dark:text-violet-400 text-xs font-semibold">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Professional Growth</span>
        </div>
        <GradientHeading as="h1">Career Center</GradientHeading>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
          Optimize your engineering career journey with AI interview coaching, ATS resume scoring, compensation guides, and structured technical roadmaps.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {careerCards.map((card) => {
          const Icon = card.icon
          return (
            <Card key={card.href} className="flex flex-col justify-between group h-full">
              <CardHeader className="space-y-3 pb-4">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg border border-violet-500/20 bg-violet-500/10 text-violet-700 dark:text-violet-400 flex items-center justify-center">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase bg-secondary text-muted-foreground border border-border/40 tracking-wider">
                    {card.badge}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <CardTitle className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                    {card.title}
                  </CardTitle>
                  <CardDescription className="text-xs leading-relaxed">
                    {card.description}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <Link href={card.href} className="block">
                  <Button variant="secondary" size="sm" className="w-full">
                    <span>{card.cta}</span>
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <RelatedResources
        topics={['system-design', 'react', 'ai-engineering']}
        explicitSlugs={['/finance-calculator-hub', '/learn/quiz', '/ai/resume-builder']}
        excludeHref="/career"
      />
    </div>
  )
}
