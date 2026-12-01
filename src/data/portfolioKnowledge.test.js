import { describe, it, expect } from 'vitest';
import { retrieveRelevantKnowledge, buildRAGContext } from './portfolioKnowledge';
import { personalInfo, projects, skillCategories } from './portfolioData';

describe('Portfolio Data & RAG Knowledge Retrieval', () => {
  it('contains authentic personal identity for Hariharan A', () => {
    expect(personalInfo.name).toBe('Hariharan A');
    expect(personalInfo.email).toBe('a.hariharan102006@gmail.com');
    expect(personalInfo.institution).toBe('Sri Eshwar College of Engineering');
  });

  it('includes all documented core projects', () => {
    const projectIds = projects.map((p) => p.id);
    expect(projectIds).toContain('bias-mitra');
    expect(projectIds).toContain('seamless-attendance');
    expect(projectIds).toContain('ungal-thittam');
    expect(projectIds).toContain('trackify');
    expect(projectIds).toContain('startup-os');
  });

  it('has categorized technical skills', () => {
    const categories = skillCategories.map((c) => c.category);
    expect(categories).toEqual([
      'Programming',
      'Web Development',
      'Core Concepts',
      'Databases',
      'Deployment',
    ]);
  });

  it('retrieves BiasMitra chunk for BiasMitra queries', () => {
    const results = retrieveRelevantKnowledge('Explain BiasMitra dataset auditing', 3);
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].id).toBe('project-biasmitra');
  });

  it('retrieves Seamless Attendance chunk for RVS prize or Raspberry Pi queries', () => {
    const results = retrieveRelevantKnowledge('Which project won first prize at RVS Technical Campus on Raspberry Pi?', 3);
    expect(results[0].id).toBe('project-seamless-attendance');
  });

  it('builds grounded context string for Gemini prompts', () => {
    const context = buildRAGContext('Tell me about Ungal Thittam');
    expect(context).toContain('Ungal Thittam');
    expect(context).toContain('Flutter');
  });
});
