import { useEffect, useMemo, useRef, useState } from 'react';
import useGhostText, { canGhost } from './useGhostText.js';
import { pickFields } from '../core/fields.js';
import { toDisplay } from '../core/format.js';
import { withPlaceholders } from '../core/placeholder.js';

const A4_WIDTH = 794;
const STEPS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

export default function Preview({ template, data, editing = false, settings = {}, language = 'en' }) {
  const { Component } = template;
  const box = useRef(null);
  const page = useRef(null);
  const [fit, setFit] = useState(1);
  const [step, setStep] = useState(STEPS.indexOf(1));
  const scale = fit * STEPS[step];
  const ghost = editing && canGhost;
  const { fields } = template;
  const shown = useMemo(() => toDisplay(pickFields(ghost ? withPlaceholders(data) : data, fields)), [ghost, data, fields]);
  const printed = useMemo(() => toDisplay(pickFields(data, fields)), [data, fields]);
  useGhostText(page, shown);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      if (width > 0) setFit(Math.min(1, width / A4_WIDTH));
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const pageStyle = {
    zoom: scale,
    '--cv-font-size': `${settings.fontSize || 10.5}pt`,
    '--cv-line-height': settings.lineHeight || 1.3,
    '--cv-page-padding': `${settings.margin ?? 9}mm`,
  };

  return (
    <div className="preview" ref={box}>
      {editing && <div className="zoom-bar">
        <button type="button" aria-label="Zoom out" disabled={step === 0} onClick={() => setStep(step - 1)}>−</button>
        <button type="button" title="Reset zoom" onClick={() => setStep(STEPS.indexOf(1))}>{Math.round(scale * 100)}%</button>
        <button type="button" aria-label="Zoom in" disabled={step === STEPS.length - 1} onClick={() => setStep(step + 1)}>+</button>
      </div>}
      <div className={`preview-scale${ghost ? ' screen-only' : ''}`} ref={page} style={pageStyle}><Component data={shown} language={language} /></div>
      {ghost && <div className="print-only"><div className="preview-scale" style={pageStyle}><Component data={printed} language={language} /></div></div>}
    </div>
  );
}
