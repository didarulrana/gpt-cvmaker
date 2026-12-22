const text = (value) => (Array.isArray(value) ? value.join(' ') : String(value || '')).trim();

export function calculateATSScore(data = {}) {
  const basics = data.basics || {};
  const experience = Array.isArray(data.experience) ? data.experience : [];
  const education = Array.isArray(data.education) ? data.education : [];
  const skills = Array.isArray(data.skills) ? data.skills.map(text).filter(Boolean) : [];
  const projects = Array.isArray(data.projects) ? data.projects : [];
  const certifications = Array.isArray(data.certifications) ? data.certifications : [];
  const links = Array.isArray(basics.links) ? basics.links.map(text).filter(Boolean) : [];
  const checks = [];
  let score = 0;

  const add = (label, points, max, done, suggestion) => {
    score += points;
    checks.push({ label, points, max, done, suggestion: done ? '' : suggestion });
  };

  add('Full name', basics.name?.trim() ? 5 : 0, 5, Boolean(basics.name?.trim()), 'Add your full name.');
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(basics.email || '');
  add('Professional email', emailValid ? 5 : 0, 5, emailValid, 'Add a valid, professional email address.');
  add('Phone number', basics.phone?.trim() ? 5 : 0, 5, Boolean(basics.phone?.trim()), 'Add a reachable phone number.');
  add('Target job title', basics.title?.trim() ? 5 : 0, 5, Boolean(basics.title?.trim()), 'Add the job title you are targeting.');

  const summaryLength = text(basics.summary).length;
  const summaryPoints = summaryLength >= 50 && summaryLength <= 500 ? 15 : summaryLength >= 20 ? 8 : 0;
  add('Professional summary', summaryPoints, 15, summaryPoints === 15, 'Write a focused 50–500 character summary with your role, strengths and relevant expertise.');

  const hasExperience = experience.some((item) => text(item.role) || text(item.company));
  const completeExperience = experience.some((item) => text(item.role) && text(item.company));
  const bulletCount = experience.reduce((total, item) => total + (Array.isArray(item.bullets) ? item.bullets.filter((line) => text(line)).length : 0), 0);
  add('Work experience', hasExperience ? 10 : 0, 10, hasExperience, 'Add relevant work experience, internships or practical experience.');
  add('Role and employer', completeExperience ? 5 : 0, 5, completeExperience, 'Include both your job title and employer for each relevant role.');
  add('Achievement bullets', bulletCount >= 2 ? 10 : bulletCount === 1 ? 5 : 0, 10, bulletCount >= 2, 'Add at least two concise responsibility or achievement bullets. Use action verbs and measurable results where possible.');

  const hasEducation = education.some((item) => text(item.degree) || text(item.school));
  const completeEducation = education.some((item) => text(item.degree) && text(item.school));
  const educationDetails = education.some((item) => text(item.start) || text(item.end) || text(item.result));
  add('Education', completeEducation ? 10 : hasEducation ? 5 : 0, 10, completeEducation, 'Add your degree or qualification and the institution name.');
  add('Education details', educationDetails ? 5 : 0, 5, educationDetails, 'Add a graduation year, study period or result if relevant.');

  const skillPoints = skills.length >= 5 ? 15 : skills.length >= 3 ? 10 : skills.length > 0 ? 5 : 0;
  add('Relevant skills', skillPoints, 15, skillPoints === 15, 'List at least five relevant skills using clear, standard terms from your target role.');

  const hasProjects = projects.some((item) => text(item.name) || text(item.desc));
  const hasCertifications = certifications.some((item) => text(item.name));
  add('Projects or certifications', hasProjects || hasCertifications ? 5 : 0, 5, hasProjects || hasCertifications, 'Add relevant projects, training or certifications if you have them.');
  add('Professional links', links.length ? 5 : 0, 5, links.length > 0, 'Add a LinkedIn, portfolio or relevant professional profile link.');

  const maxScore = checks.reduce((total, item) => total + item.max, 0);
  const normalizedScore = maxScore ? Math.round((score / maxScore) * 100) : 0;
  return { score: normalizedScore, checks, completed: checks.filter((item) => item.done).length, total: checks.length };
}
