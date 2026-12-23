import assert from 'node:assert/strict';
import test from 'node:test';
import { projects } from '../data/projects';
import {
  countProjectsInCategory,
  filterProjectsByCategory,
  getFeaturedProjects,
  getProjectBySlug,
} from './projectFilter';

test('returns all projects when category is All', () => {
  const all = filterProjectsByCategory(projects, 'All');
  assert.equal(all.length, projects.length);
  assert.equal(countProjectsInCategory(projects, 'All'), 6);
});

test('filters POS & Retail Technology accurately', () => {
  const pos = filterProjectsByCategory(projects, 'POS & Retail Technology');
  assert.deepEqual(
    pos.map((p) => p.slug),
    ['samtill-pos', 'qusar-pos'],
  );
});

test('looks up individual case study slugs accurately', () => {
  const korleBu = getProjectBySlug(projects, 'korle-bu-wayfinding');
  assert.ok(korleBu);
  assert.equal(korleBu?.status, 'Concept');
  assert.equal(getProjectBySlug(projects, 'missing-slug'), undefined);
});

test('featured projects returns only featured entries', () => {
  const featured = getFeaturedProjects(projects);
  assert.ok(featured.length >= 4);
  assert.ok(featured.every((p) => p.featured));
});
