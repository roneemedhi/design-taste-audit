export const CONFIG={
 "name": "Design Taste Audit",
 "repo": "design-taste-audit",
 "tag": "Make AI-built sites look designed, not generated",
 "live": "https://designtaste.productbyronee.me/",
 "fields": [
  {
   "k": "hierarchy",
   "l": "Visual hierarchy",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 55,
   "u": 50,
   "o": []
  },
  {
   "k": "colour",
   "l": "Colour discipline",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 45,
   "u": 50,
   "o": []
  },
  {
   "k": "type",
   "l": "Typography quality",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 60,
   "u": 50,
   "o": []
  },
  {
   "k": "spacing",
   "l": "Spacing consistency",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 50,
   "u": 50,
   "o": []
  },
  {
   "k": "motion",
   "l": "Motion purpose",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 40,
   "u": 50,
   "o": []
  },
  {
   "k": "mobile",
   "l": "Mobile polish",
   "t": "range",
   "mn": 0,
   "mx": 100,
   "st": 5,
   "d": 65,
   "u": 50,
   "o": []
  }
 ],
 "defaults": {
  "hierarchy": 55,
  "colour": 45,
  "type": 60,
  "spacing": 50,
  "motion": 40,
  "mobile": 65
 },
 "chips": [
  "visual hierarchy",
  "design system",
  "colour theory",
  "motion design",
  "WCAG",
  "responsive design"
 ]
}
export function clamp(x,lo,hi){const n=Number(x);return Math.min(hi,Math.max(lo,Number.isFinite(n)?n:lo))}
// Numeric inputs are limited to 0 to 1,000,000 unless a tighter range is stated.
export function clampNumber(value,min=0,max=1000000){return clamp(value,min,max)}
export function compute(input){const v={...(input||{})};for(const f of CONFIG.fields){if(f.t==='select'){if(!f.o.includes(v[f.k]))v[f.k]=f.d;}else v[f.k]=clampNumber(v[f.k]??f.d,f.mn??0,f.mx??1000000);}
const score=Math.round(v.hierarchy*.25+v.colour*.2+v.type*.2+v.spacing*.15+v.motion*.1+v.mobile*.1);
const dims=[['Hierarchy',v.hierarchy],['Colour',v.colour],['Typography',v.type],['Spacing',v.spacing],['Motion',v.motion],['Mobile',v.mobile]].sort((a,b)=>a[1]-b[1]);
const rows=dims.map(d=>[d[0],d[1]+'/100',d[1]<50?'Fix first':d[1]<75?'Improve':'Keep','See recommendation']);
const recs=['Use two base colours for mood, one accent for personality and CTA, roughly 60-30-10.','Fix the weakest dimension first: '+dims[0][0]+'.','One display font, one body font, 8pt spacing rhythm, 44px touch targets.'];
return {score,verdict:score>=75?'Designed feel':score>=55?'Promising, needs taste pass':'Generic AI look risk',kpis:[['Weakest',dims[0][0]],['Strongest',dims[5][0]],['Fix order','Weakest first']],series:dims,rows,recs}
}
