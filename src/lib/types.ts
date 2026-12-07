export interface FrontMatter {
  slug: string;
  title: string;
  description?: string;
  summary?: string;
  date: string;
  category?: string;
  difficulty?: string;
  tags?: string[];
  topics?: string[];
  image?: string;
  noIndex?: boolean;
  readingTimeMinutes?: number;
}

export interface MdxDocument {
  frontMatter: FrontMatter;
  mdxSource: string;
}

export interface Project {
  id: string;
  title: string;
  path: string;
  live: string | null;
  github: string;
  image: string;
  description: string;
  appleStore?: string | null;
}

export interface ProjectsData {
  mobile?: Project[];
  react?: Project[];
  javascript?: Project[];
  responsive?: Project[];
  next?: Project[];
  [category: string]: Project[] | undefined;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ToolExample {
  title: string;
  input: string;
  output?: string;
  note?: string;
}
