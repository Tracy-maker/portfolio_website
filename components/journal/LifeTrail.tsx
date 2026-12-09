"use client";
import { useState } from "react";
const stages = [
 {label:"Roots",period:"The beginning",title:"From China to Australia",body:"A journey across countries and into a new chapter of life."},
 {label:"Learning",period:"2010–2013",title:"University years",body:"Studying accounting and finance at the University of Queensland, alongside community and student activities."},
 {label:"First steps",period:"2013–2016",title:"Entering the working world",body:"An internship and early accounting roles built the foundations for a career in finance."},
 {label:"Growth",period:"2017–2024",title:"Growing through experience",body:"From accounting to financial planning, with increasing responsibilities and a CPA qualification."},
 {label:"Today",period:"2024–present",title:"A story still unfolding",body:"Senior FP&A Analyst in Sydney. The journey continues beyond work, through everyday life and new experiences."}
];
export default function LifeTrail(){
 const [active,setActive]=useState(0);
 const stage=stages[active];
 return <div className="life-trail">
 <span className="eyebrow">A LIFE IN MOTION</span><h3>Every step, a new chapter.</h3>
 <div className="trail-track"><div className="trail-line"/><div className="trail-walker" style={{left: (10+active*20)+"%"}} aria-hidden="true"><svg viewBox="0 0 64 84" fill="none"><circle cx="33" cy="12" r="9" fill="#ad8866"/><path d="M33 24l-12 26 26 0-12-26" fill="#66796b"/><path d="M30 30l-15 15m21-15 15 12M27 50l-8 24m20-24 12 22" stroke="#3e453b" strokeWidth="5" strokeLinecap="round"/><path d="M24 8q8-14 18 0v8H24Z" fill="#35382e"/><path d="M25 28l-9 13 5 12 8-5" fill="#ad8866"/></svg></div>
 <div className="trail-stops">{stages.map((s,i)=><button type="button" key={s.label} aria-pressed={i===active} onClick={()=>setActive(i)}><span className="trail-dot"/><span>{s.label}</span></button>)}</div></div>
 <div className="trail-story" aria-live="polite"><span className="eyebrow">{stage.period}</span><h4>{stage.title}</h4><p>{stage.body}</p><div className="trail-actions"><button type="button" disabled={active===0} onClick={()=>setActive(a=>a-1)}>Previous</button><button type="button" disabled={active===stages.length-1} onClick={()=>setActive(a=>a+1)}>Next chapter</button></div></div>
 </div>
}
