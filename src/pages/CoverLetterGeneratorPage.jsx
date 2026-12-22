import { useEffect, useMemo, useState } from 'react';

export default function CoverLetterGeneratorPage() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [manager, setManager] = useState('');
  const [skills, setSkills] = useState('');
  const [achievement, setAchievement] = useState('');
  const [tone, setTone] = useState('Professional');
  const generatedLetter = useMemo(() => {
    const greeting = manager.trim() ? `Dear ${manager.trim()},` : 'Dear Hiring Manager,';
    const intro = `I am writing to express my interest in the ${role.trim() || '[Job Title]'} position${company.trim() ? ` at ${company.trim()}` : ''}. I am enthusiastic about the opportunity to bring my experience, practical skills, and commitment to quality work to your team. Through my previous responsibilities and professional development, I have built a foundation that I believe aligns well with the needs of this role.`;
    const middle = `My relevant strengths include ${skills.trim() || '[relevant skills]'}. ${achievement.trim() ? `One contribution I am particularly proud of is ${achievement.trim()}. This experience strengthened my ability to take ownership, solve problems thoughtfully, and work toward clear outcomes.` : 'In my previous work and projects, I have focused on being dependable, learning quickly, communicating clearly, and delivering work to a high standard. I value collaboration and take a practical, organized approach when working toward shared goals.'}`;
    const fit = `I am interested in ${company.trim() || 'your organization'} because this opportunity would allow me to apply my strengths while continuing to grow professionally. I would bring a positive attitude, a willingness to learn, and a thoughtful approach to the responsibilities of the position.`;
    const close = tone === 'Warm'
      ? 'I would be glad to discuss how my background and interests could support your team. Thank you for taking the time to review my application. I look forward to hearing from you.'
      : 'Thank you for your time and consideration. I would welcome the opportunity to discuss how my experience, skills, and approach could contribute to your team.';
    return `${greeting}\n\n${intro}\n\n${middle}\n\n${fit}\n\n${close}\n\nSincerely,\n${name.trim() || '[Your Name]'}`;
  }, [name, role, company, manager, skills, achievement, tone]);

  const [draft, setDraft] = useState(generatedLetter);
  useEffect(() => setDraft(generatedLetter), [generatedLetter]);

  const downloadDraft = () => {
    const blob = new Blob([draft], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'cover-letter.txt';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="wrap career-tool-page cover-letter-page">
      <div className="career-tool-hero">
        <span className="eyebrow">CAREER TOOL</span>
        <h1>Cover Letter Generator</h1>
        <p>Create a detailed first draft from your application details, then edit the letter directly before copying or downloading it.</p>
      </div>
      <div className="cover-letter-layout">
        <section className="career-source-card cover-letter-details">
          <div>
            <span className="eyebrow">STEP 1</span>
            <h2>Application Details</h2>
            <p className="cover-letter-helper">Add the role information and real examples you want your letter to highlight.</p>
          </div>
          <div className="cover-letter-fields">
            <label className="career-select-label">Your name<input value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" /></label>
            <label className="career-select-label">Job title<input value={role} onChange={e => setRole(e.target.value)} placeholder="e.g. Marketing Executive" /></label>
            <label className="career-select-label">Company<input value={company} onChange={e => setCompany(e.target.value)} placeholder="Company name" /></label>
            <label className="career-select-label">Hiring manager <span className="optional-label">Optional</span><input value={manager} onChange={e => setManager(e.target.value)} placeholder="Name, if known" /></label>
            <label className="career-select-label cover-letter-field-wide">Relevant skills<input value={skills} onChange={e => setSkills(e.target.value)} placeholder="Skills relevant to this role" /></label>
            <label className="career-select-label cover-letter-field-wide">Relevant achievement<textarea value={achievement} onChange={e => setAchievement(e.target.value)} rows={4} placeholder="Describe a real contribution, project, or measurable result" /></label>
            <label className="career-select-label cover-letter-field-wide">Tone<select value={tone} onChange={e => setTone(e.target.value)}><option>Professional</option><option>Warm</option></select></label>
          </div>
        </section>

        <section className="career-source-card cover-letter-draft">
          <div>
            <span className="eyebrow">STEP 2</span>
            <h2>Your Draft</h2>
            <p className="cover-letter-helper">Click inside the letter to edit any sentence. Your edits are included when you copy or download it.</p>
          </div>
          <label className="cover-letter-draft-label" htmlFor="cover-letter-draft">Editable cover letter</label>
          <textarea id="cover-letter-draft" className="summary-textarea cover-letter-output" value={draft} onChange={e => setDraft(e.target.value)} placeholder="Your letter will appear here." spellCheck />
          <div className="career-source-actions">
            <button className="btn btn-primary" type="button" onClick={() => navigator.clipboard?.writeText(draft)}>Copy cover letter</button>
            <button className="btn" type="button" onClick={downloadDraft}>Download .txt</button>
          </div>
          <p className="ats-disclaimer">This is a starter draft. Personalize it for the role, verify every claim, and remove any placeholder text before applying.</p>
        </section>
      </div>
    </div>
  );
}
