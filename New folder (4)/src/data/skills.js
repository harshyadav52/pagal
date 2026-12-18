export const SKILL_GROUPS = [
  {
    title: 'Design',
    skills: ['Figma', 'Visual Design', 'Typography', 'Design Systems', 'Responsive Design', 'Adobe Creative Suite'],
  },
  {
    title: 'Research',
    skills: ['User Research', 'Competitor Analysis', 'User Personas', 'Journey Mapping', 'Usability Testing', 'Information Architecture'],
  },
  {
    title: 'UX & Prototyping',
    skills: ['Interaction Design', 'Wireframing & Prototyping', 'User Flows', 'Accessibility', 'Design Thinking'],
  },
  {
    title: 'Code',
    skills: ['HTML', 'CSS', 'Java', 'C++'],
  },
]

export const SKILLS = SKILL_GROUPS.flatMap((g) => g.skills)
