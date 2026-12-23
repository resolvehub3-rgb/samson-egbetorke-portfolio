import type { ProjectCategory, ProjectItem } from '../types/portfolio';

export function filterProjectsByCategory(
  items: ProjectItem[],
  category: 'All' | ProjectCategory,
): ProjectItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.categories.includes(category));
}

export function getFeaturedProjects(items: ProjectItem[]): ProjectItem[] {
  return items.filter((item) => item.featured);
}

export function getProjectBySlug(items: ProjectItem[], slug: string): ProjectItem | undefined {
  return items.find((item) => item.slug === slug);
}

export function countProjectsInCategory(
  items: ProjectItem[],
  category: 'All' | ProjectCategory,
): number {
  return filterProjectsByCategory(items, category).length;
}
