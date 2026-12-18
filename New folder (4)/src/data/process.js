export const PROCESS_INTRO =
  'A repeatable process that takes an idea from a vague problem to a prototype that has already been tested with real people.'

export const PROCESS_STEPS = [
  {
    no: '01',
    title: 'Research first',
    body: 'Talk to users, map the current flow, and pin down the actual problem before touching Figma.',
    outputs: ['Interview notes', 'Competitor audit', 'Problem statement'],
  },
  {
    no: '02',
    title: 'Information architecture',
    body: 'Structure content and navigation so nothing important is ever more than a couple of taps away.',
    outputs: ['Sitemap', 'User flows'],
  },
  {
    no: '03',
    title: 'Wireframes to prototypes',
    body: 'Low-fidelity flows first, then interactive prototypes that are honest about edge cases.',
    outputs: ['Low-fi wireframes', 'Clickable prototype'],
  },
  {
    no: '04',
    title: 'Visual & interaction design',
    body: 'Consistent type, spacing, color and motion that reinforce hierarchy instead of fighting it.',
    outputs: ['UI kit', 'Style guide'],
  },
  {
    no: '05',
    title: 'Accessibility',
    body: 'Legible contrast, sensible tap targets, and flows that hold up with a keyboard or screen reader.',
    outputs: ['Contrast checks', 'Tap-target audit'],
  },
  {
    no: '06',
    title: 'Test and iterate',
    body: "Usability testing surfaces what's actually confusing — then the design gets sharper.",
    outputs: ['Usability report', 'Iteration list'],
  },
]
