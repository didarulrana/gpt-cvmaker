const words = (value) => (value.trim().match(/[\\p{L}\\p{N}][\\p{L}\\p{N}’'+#.-]*/gu) || []);
const sentences = (value) => value.split(/[.!?]+/).map((part) => part.trim()).filter(Boolean);

const FIRST_PERSON = /\\b(i|i'm|i am|me|my|mine|we|our|ours)\\b/i;
const CLICHES = [
  'hardworking', 'hard-working', 'team player', 'go-getter', 'highly motivated',
  'detail-oriented', 'think outside the box', 'people person', 'self-starter',
  'results-driven professional', 'dynamic individual', 'fast learner',
];
const ACTION_WORDS = [
  'led', 'built', 'managed', 'developed', 'created', 'improved', 'delivered',
  'designed', 'launched', 'increased', 'reduced', 'analysed', 'analyzed',
  'implemented', 'coordinated', 'achieved', 'optimized', 'optimised',
  'supported', 'trained', 'generated', 'transformed', 'specialized', 'specialised',
];

export function checkProfessionalSummary(summary, targetRole = '', keySkills = '') {
  const value = summary.trim();
  const tokens = words(value);
  const sentenceList = sentences(value);
  const lower = value.toLowerCase();
  const role = targetRole.trim().toLowerCase();
  const skills = keySkills.split(',').map((skill) => skill.trim().toLowerCase()).filter(Boolean);
  const matchedSkills = skills.filter((skill) => skill.length > 1 && lower.includes(skill));
  const actionMatches = ACTION_WORDS.filter((word) => new RegExp('\\\\b' + word + '\\\\b', 'i').test(value));
  const cliches = CLICHES.filter((phrase) => lower.includes(phrase));
  const hasNumber = /\\b\\d+(?:[.,]\\d+)?%?\\b/.test(value);
  const hasRole = role ? lower.includes(role) : null;
  const checks = [
    { label: 'Length', points: tokens.length >= 35 && tokens.length <= 90 ? 20 : tokens.length >= 25 && tokens.length <= 110 ? 12 : 4, max: 20, detail: tokens.length >= 35 && tokens.length <= 90 ? 'Good length: aim for a concise 35–90 word summary.' : 'Aim for 35–90 words. Keep only the most relevant information.' },
    { label: 'Sentence structure', points: sentenceList.length >= 2 && sentenceList.length <= 4 ? 15 : sentenceList.length === 1 || sentenceList.length === 5 ? 9 : 4, max: 15, detail: sentenceList.length >= 2 && sentenceList.length <= 4 ? 'Clear, readable sentence count.' : 'Use around 2–4 short, focused sentences.' },
    { label: 'Professional voice', points: FIRST_PERSON.test(value) ? 3 : 10, max: 10, detail: FIRST_PERSON.test(value) ? 'Remove first-person wording such as “I”, “my” or “we”.' : 'Professional third-person style is maintained.' },
    { label: 'Role focus', points: role ? (hasRole ? 15 : 5) : 10, max: 15, detail: role ? (hasRole ? 'Your target role appears in the summary.' : 'Mention your target role naturally in the summary.') : 'Add a target role above to check role alignment.' },
    { label: 'Relevant skills', points: skills.length ? Math.round((matchedSkills.length / skills.length) * 15) : 8, max: 15, detail: skills.length ? (matchedSkills.length ? `Matched skills: ${matchedSkills.join(', ')}.` : 'Include a few relevant skills from your target roles.') : 'Add comma-separated target skills above for a more useful keyword check.' },
    { label: 'Evidence and impact', points: hasNumber ? 15 : 6, max: 15, detail: hasNumber ? 'Includes a measurable result or figure.' : 'Where possible, add a real number, scale, percentage or outcome to show impact.' },
    { label: 'Specific language', points: Math.max(0, 10 - cliches.length * 3) + (actionMatches.length ? 0 : 0), max: 10, detail: cliches.length ? `Replace generic phrases: ${cliches.join(', ')}.` : 'Avoids common generic CV phrases.' },
    { label: 'Action-oriented wording', points: actionMatches.length ? 5 : 2, max: 5, detail: actionMatches.length ? `Strong wording found: ${actionMatches.slice(0, 5).join(', ')}.` : 'Use precise action words that show what you do or deliver.' },
  ];
  const max = checks.reduce((total, item) => total + item.max, 0);
  const rawScore = checks.reduce((total, item) => total + item.points, 0);
  const suggestions = checks.filter((item) => item.points < item.max * 0.7).map((item) => item.detail);
  if (!value) suggestions.unshift('Write a short professional summary that introduces your role, strongest skills and relevant value.');
  return {
    score: value ? Math.round((rawScore / max) * 100) : 0,
    wordCount: tokens.length,
    characterCount: value.length,
    sentenceCount: sentenceList.length,
    checks,
    suggestions,
    matchedSkills,
  };
}
