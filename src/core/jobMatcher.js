const STOP_WORDS = new Set(`
a an and are as at be been being by for from has have in into is it its of on or our that the their then there these they this to was we were will with you your about across after all also any apply applying based best build can candidate capable career company create customer demonstrate develop different each experience find focus good help including job knowledge learn level looking make manage more most must new not opportunity other overview own position provide role seeking skills strong such support team through using want work working years
`.trim().split(/\s+/));

const words = (value) => String(value || '').toLowerCase().match(/[a-z][a-z0-9+#.-]{2,}/g) || [];

function collectCVText(data = {}) {
  const basics = data.basics || {};
  const parts = [basics.title, basics.summary];
  for (const item of data.experience || []) parts.push(item.role, item.company, item.desc, ...(item.bullets || []));
  for (const item of data.education || []) parts.push(item.degree, item.school, item.result);
  for (const item of data.skills || []) parts.push(item);
  for (const item of data.projects || []) parts.push(item.name, item.desc);
  for (const item of data.certifications || []) parts.push(item.name, item.issuer);
  for (const item of data.languages || []) parts.push(item.name, item.level);
  return parts.filter(Boolean).join(' ');
}

export function matchJobDescription(data, jobDescription) {
  const descriptionWords = words(jobDescription).filter((word) => !STOP_WORDS.has(word));
  const frequencies = new Map();
  for (const word of descriptionWords) frequencies.set(word, (frequencies.get(word) || 0) + 1);
  const cvWords = new Set(words(collectCVText(data)));
  const keywords = [...frequencies.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 24)
    .map(([word]) => ({ word, matched: cvWords.has(word) }));
  const matched = keywords.filter((item) => item.matched).map((item) => item.word);
  const missing = keywords.filter((item) => !item.matched).map((item) => item.word);
  return { score: keywords.length ? Math.round((matched.length / keywords.length) * 100) : 0, keywords, matched, missing, total: keywords.length };
}
