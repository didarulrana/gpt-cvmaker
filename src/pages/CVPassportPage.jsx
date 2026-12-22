import { useMemo, useState } from 'react';
import { calculateATSScore } from '../core/ats.js';
import { exportPDF } from '../services/export.js';

const regions = [
  { id: 'bd', label: 'Bangladesh', hint: 'বাংলাদেশের প্রচলিত CV format', photo: true, personal: true, references: true, order: ['summary','experience','education','skills','personal','references'] },
  { id: 'eu', label: 'Europe', hint: 'Privacy-conscious, skills-first format', photo: false, personal: false, references: false, order: ['summary','experience','skills','education','certifications','languages'] },
  { id: 'me', label: 'Middle East', hint: 'International profile with nationality details', photo: true, personal: true, references: false, order: ['summary','experience','skills','education','certifications','languages'] },
  { id: 'us', label: 'USA', hint: 'ATS-friendly resume format', photo: false, personal: false, references: false, order: ['summary','experience','skills','education','projects','certifications'] },
];
const industries = {
  bank: { label: 'Banking & Finance', roles: ['Relationship Officer','Credit Analyst','Branch Operations Officer'], skills: 'Financial analysis, Customer service, Risk assessment, MS Excel, Compliance' },
  ngo: { label: 'NGO & Development', roles: ['Program Officer','Project Coordinator','Field Officer'], skills: 'Project coordination, Community engagement, Reporting, Monitoring & Evaluation, Stakeholder communication' },
  garments: { label: 'Garments & Textile', roles: ['Merchandiser','Production Officer','Quality Assurance Officer'], skills: 'Production planning, Quality control, Compliance, Supply chain, Team coordination' },
  it: { label: 'IT & Technology', roles: ['IT Officer','Software Developer','IT Support Engineer'], skills: 'Troubleshooting, Networking, SQL, Documentation, Technical support' },
};
const blank = { name:'', title:'', email:'', phone:'', address:'', summary:'', nationality:'', dateOfBirth:'', skills:'', experienceRole:'', company:'', years:'', achievement:'', degree:'', institution:'', result:'', languages:'English, Bengali', reference:'', photo:'' };
const help = {
  name:'আপনার পাসপোর্ট বা অফিসিয়াল ডকুমেন্টে যেভাবে নাম আছে, সেভাবে ইংরেজিতে লিখুন।',
  title:'যে পদের জন্য আবেদন করছেন, সেই job title ব্যবহার করুন।',
  summary:'২–৪ লাইনে আপনার অভিজ্ঞতা, দক্ষতা ও লক্ষ্য লিখুন।',
  achievement:'কাজের ফলাফল সংখ্যা দিয়ে বোঝান। যেমন: Reduced processing time by 20%.',
  skills:'Job description-এর সঙ্গে মেলে এমন সত্যিকারের দক্ষতা লিখুন। কমা দিয়ে আলাদা করুন।',
  nationality:'আপনার জাতীয়তা লিখুন। সব দেশের CV-তে এটি প্রয়োজন হয় না।',
  dateOfBirth:'জন্মতারিখ কেবল প্রয়োজন হলে দিন।',
};
const labels = { name:'Full name',title:'Target job title',email:'Email address',phone:'Phone number',address:'City / Location',summary:'Professional summary',nationality:'Nationality',dateOfBirth:'Date of birth',skills:'Key skills',experienceRole:'Most recent job title',company:'Company / Employer',years:'Years of experience',achievement:'Key achievement',degree:'Degree / Qualification',institution:'Institution',result:'Result / Graduation year',languages:'Languages',reference:'Reference (optional)' };
const sectionTitles = { summary:'Professional Summary',experience:'Work Experience',education:'Education',skills:'Key Skills',personal:'Personal Details',references:'References',certifications:'Certifications',languages:'Languages',projects:'Projects' };

export default function CVPassportPage() {
 const [regionId,setRegionId]=useState('bd');
 const [industry,setIndustry]=useState('it');
 const [data,setData]=useState(blank);
 const [step,setStep]=useState(0);
 const region=regions.find(r=>r.id===regionId);
 const scoreData={basics:{name:data.name,title:data.title,email:data.email,phone:data.phone,summary:data.summary,links:[]},experience:data.experienceRole||data.company?[{role:data.experienceRole,company:data.company,bullets:data.achievement?[data.achievement]:[]}]:[],education:data.degree||data.institution?[{degree:data.degree,school:data.institution,result:data.result}]:[],skills:data.skills.split(',').map(x=>x.trim()).filter(Boolean),projects:[],certifications:[]};
 const score=useMemo(()=>calculateATSScore(scoreData),[data]);
 const set=(key,value)=>setData(old=>({...old,[key]:value}));
 const fields=['name','title','email','phone','address','summary','experienceRole','company','years','achievement','degree','institution','result','skills','languages'];
 const fieldGroups=[['name','title','email','phone','address'],['summary','experienceRole','company','years','achievement'],['degree','institution','result','skills','languages']];
 const tips=score.checks.filter(x=>!x.done).slice(0,3);
 const roleOptions=industries[industry].roles;
 const onPhoto=event=>{const file=event.target.files?.[0];if(!file)return;if(!file.type.startsWith('image/'))return;const reader=new FileReader();reader.onload=()=>set('photo',String(reader.result));reader.readAsDataURL(file);};
 const renderField=(key)=> <label className="passport-field" key={key}><span>{labels[key]}</span>{key==='summary'||key==='achievement'?<textarea rows={key==='summary'?4:3} value={data[key]} onChange={e=>set(key,e.target.value)} placeholder={key==='achievement'?'e.g. Improved monthly reporting accuracy by 18%':''}/>:<input value={data[key]} onChange={e=>set(key,e.target.value)} placeholder={key==='skills'?'e.g. Project management, Excel, Reporting':''}/ >}{help[key]&&<small>{help[key]}</small>}</label>;
 const previewSections=region.order.filter(k=>k!=='personal'||region.personal).filter(k=>k!=='references'||region.references).filter(k=>k!=='certifications'&&k!=='projects');
 return <div className="passport-page">
  <header className="passport-header"><strong>CV PASSPORT</strong><span>একবার লেখো, যে দেশের CV চাও নাও</span><button className="btn passport-download" onClick={()=>exportPDF('CV Passport - '+(data.name||'Resume'))}>Download PDF</button></header>
  <div className="passport-regions" role="group" aria-label="Choose CV destination">{regions.map(r=><button key={r.id} className={regionId===r.id?'active':''} onClick={()=>{setRegionId(r.id);setStep(0);}}>{r.label}{regionId===r.id?' ✓':''}</button>)}</div>
  <div className="passport-workspace">
   <section className="passport-form-panel">
    <div className="passport-progress"><span>ধাপ {step+1}/3</span><div><i style={{width:`${(step+1)/3*100}%`}}/></div></div>
    <div className="passport-step-title"><h1>{['আপনার পরিচয় ও লক্ষ্য','অভিজ্ঞতা ও দক্ষতা','শিক্ষা ও অতিরিক্ত তথ্য'][step]}</h1><p>{region.hint}</p></div>
    {step===0&&<><label className="passport-field"><span>কোথায় আবেদন করছেন?</span><select value={industry} onChange={e=>setIndustry(e.target.value)}>{Object.entries(industries).map(([id,v])=><option key={id} value={id}>{v.label}</option>)}</select><small>আপনার industry অনুযায়ী job title ও skill example দেখানো হবে।</small></label><div className="passport-field-grid">{fieldGroups[0].map(renderField)}</div>{region.photo&&<label className="passport-field"><span>Profile photo (optional)</span><input type="file" accept="image/*" onChange={onPhoto}/></label>}</>}
    {step===1&&<div className="passport-field-grid">{fieldGroups[1].map(renderField)}<div className="passport-role-examples"><strong>Suggested job titles</strong>{roleOptions.map(role=><button key={role} type="button" onClick={()=>set('title',role)}>{role}</button>)}</div><div className="passport-role-examples"><strong>Industry skill examples</strong><p>{industries[industry].skills}</p><button type="button" onClick={()=>set('skills',industries[industry].skills)}>Use these examples</button></div></div>}
    {step===2&&<><div className="passport-field-grid">{fieldGroups[2].map(renderField)}{region.personal&&<>{renderField('nationality')}{renderField('dateOfBirth')}</>}{region.references&&renderField('reference')}</div><div className="passport-score"><div><span>CV Readiness Score</span><strong>{score.score}/100</strong></div><div className="passport-score-track"><i style={{width:score.score+'%'}}/></div><p>আরও ভালো করতে:</p>{tips.length?tips.map(t=><small key={t.label}>• {t.suggestion}</small>):<small>দারুণ! আপনার CV-এর গুরুত্বপূর্ণ তথ্যগুলো যোগ করা হয়েছে।</small>}</div></>}
    <div className="passport-nav"><button className="btn" disabled={step===0} onClick={()=>setStep(s=>s-1)}>পেছনে</button>{step<2?<button className="btn btn-primary" onClick={()=>setStep(s=>s+1)}>পরের ধাপ</button>:<button className="btn btn-primary" onClick={()=>exportPDF('CV Passport - '+(data.name||'Resume'))}>Download PDF</button>}</div>
   </section>
   <aside className="passport-preview-wrap"><article className={'passport-preview '+(region.photo?'has-photo':'')}><header><div><h2>{data.name||'Your Name'}</h2><strong>{data.title||'Target Job Title'}</strong><p>{[data.email,data.phone,data.address].filter(Boolean).join(' · ')||'email@example.com · +880 · Dhaka'}</p></div>{region.photo&&<div className="passport-photo">{data.photo?<img src={data.photo} alt="Profile"/>:'Photo'}</div>}</header>
    {previewSections.map(section=><section key={section}><h3>{sectionTitles[section]}</h3>{section==='summary'?<p>{data.summary||'[Your professional summary]'}</p>:section==='experience'?<p><b>{data.experienceRole||'[Job title]'}</b>{data.company?' · '+data.company:' · [Company]'}{data.years?' · '+data.years+' years':' · [Years]'}<br/>{data.achievement||'[Responsibilities and measurable achievements]'}</p>:section==='education'?<p>{data.degree||'[Degree]'} · {data.institution||'[Institution]'} · {data.result||'[Result]'}</p>:section==='skills'?<p>{data.skills||'[Relevant skills]'}</p>:section==='personal'?<p>{[data.nationality,data.dateOfBirth].filter(Boolean).join(' · ')||'[Nationality]'}</p>:<p>{data.reference||'[Reference details]'}</p>}</section>)}
   </article><div className="passport-preview-note">Live preview · {region.label} format</div></aside>
  </div>
 </div>;
}
