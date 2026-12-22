import { useMemo, useState } from 'react';
const groups = {
  Leadership: 'Led Directed Guided Mentored Chaired Spearheaded Supervised Delegated Championed Mobilized'.split(' '),
  Achievement: 'Achieved Exceeded Delivered Attained Earned Improved Outperformed Completed Accelerated'.split(' '),
  Communication: 'Presented Negotiated Persuaded Briefed Advised Collaborated Corresponded Facilitated Influenced'.split(' '),
  Analysis: 'Analyzed Evaluated Assessed Audited Forecasted Identified Investigated Measured Researched Validated'.split(' '),
  Creation: 'Designed Developed Created Built Launched Established Formulated Produced Introduced'.split(' '),
  Operations: 'Coordinated Executed Implemented Organized Streamlined Optimized Managed Operated Strengthened'.split(' '),
  Sales: 'Generated Acquired Converted Retained Prospected Upsold Expanded Closed Negotiated'.split(' '),
  Support: 'Resolved Assisted Supported Educated Trained Guided Diagnosed Served'.split(' ')
};
export default function ActionVerbLibraryPage() {
 const [query,setQuery]=useState(''); const [category,setCategory]=useState('All');
 const entries=useMemo(()=>Object.entries(groups).flatMap(([group,words])=>words.map(word=>({group,word}))).filter(x=>(category==='All'||x.group===category)&&x.word.toLowerCase().includes(query.toLowerCase())),[query,category]);
 return <div className="wrap career-tool-page"><div className="career-tool-hero"><span className="eyebrow">CAREER TOOL</span><h1>Action Verb Library</h1><p>Find stronger, specific verbs to describe your contributions in a CV or cover letter.</p></div>
 <section className="career-source-card"><label className="career-select-label">Search action verbs<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. managed, designed, improved"/></label><label className="career-select-label">Category<select value={category} onChange={e=>setCategory(e.target.value)}><option>All</option>{Object.keys(groups).map(x=><option key={x}>{x}</option>)}</select></label><p className="muted">{entries.length} verbs · Select a word to copy it.</p><div className="verb-grid">{entries.map(({group,word})=><button className="verb-chip" key={word} type="button" onClick={()=>navigator.clipboard?.writeText(word)}><strong>{word}</strong><small>{group}</small></button>)}</div><p className="ats-disclaimer">Choose verbs that accurately describe work you actually performed. A strong verb works best when followed by a clear action and result.</p></section></div>;
}
