import { isValidElement, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { slugifyHeading } from '@/lib/mdx'
import { MdxPre } from '@/components/mdx/MdxPre'

function extractHeadingText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node)
  }
  if (Array.isArray(node)) {
    return node.map(extractHeadingText).join('')
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractHeadingText(node.props.children)
  }
  return ''
}

export const mdxComponents = {
  pre: MdxPre,
  h1: ({ children, ...props }: ComponentPropsWithoutRef<'h1'>) => {
    const id = slugifyHeading(extractHeadingText(children))
    return (
      <h2 id={id} {...props} className="scroll-mt-24">
        {children}
      </h2>
    )
  },
  h2: ({ children, ...props }: ComponentPropsWithoutRef<'h2'>) => {
    const id = slugifyHeading(extractHeadingText(children))
    return (
      <h2 id={id} {...props} className="scroll-mt-24">
        {children}
      </h2>
    )
  },
  h3: ({ children, ...props }: ComponentPropsWithoutRef<'h3'>) => {
    const id = slugifyHeading(extractHeadingText(children))
    return (
      <h3 id={id} {...props} className="scroll-mt-24">
        {children}
      </h3>
    )
  },
  table: ({ children, ...props }: ComponentPropsWithoutRef<'table'>) => (
    <div className="my-5 overflow-x-auto rounded-lg border border-border/60">
      <table {...props} className="w-full text-left text-xs sm:text-sm border-collapse my-0">
        {children}
      </table>
    </div>
  ),
}
