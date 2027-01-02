import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type { RevealKind } from '@/components/Reveal';

export type ProjectLink = { label: string; href: string };
export type ProjectStat = { value: string; label: string; note?: string };
export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  meta: string;
  summary: string;
  accent: string;
  order: number;
  featured: boolean;
  private?: boolean;
  reveal?: RevealKind;
  role?: string;
  stats?: ProjectStat[];
  tech: string[];
  links: ProjectLink[];
  body: string;
};

const dir = path.join(process.cwd(), 'content', 'projects');

export function getProjects(): Project[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), 'utf8'));
      return { ...(data as Omit<Project, 'slug' | 'body'>), slug: file.replace(/\.mdx$/, ''), body: content };
    })
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}
