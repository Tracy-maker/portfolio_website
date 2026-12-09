"use client";
import { useState, useEffect } from "react";
const stages = [
 {label:"Roots",period:"The beginning",title:"From China to Australia",body:"My journey from China to Australia opened a new chapter in my life."},
 {label:"Learning",period:"2010–2013",title:"University years",body:"I studied accounting and finance at the University of Queensland and took part in student and community activities."},
 {label:"First steps",period:"2013–2016",title:"Entering the working world",body:"I started with an internship and built my foundations through early accounting roles."},
 {label:"Growth",period:"2017–2024",title:"Growing through experience",body:"I grew from accounting into financial planning, taking on new responsibilities along the way."},
 {label:"Today",period:"2024–present",title:"A story still unfolding",body:"Today I work in financial planning and analysis in Sydney. My journey continues, both at work and beyond."}
];
export default function LifeTrail(){
 const [active,setActive]=useState(0);
 const [playing,setPlaying]=useState(false);
 useEffect(()=>{if(!playing)return;const timer=window.setInterval(()=>setActive(a=>(a+1)%stages.length),4500);return()=>window.clearInterval(timer)},[playing]);
 const stage=stages[active];
 return <div className="life-trail">
 <span className="eyebrow">A LIFE IN MOTION</span><h3>Every step, a new chapter.</h3>
 <div className="trail-landscape" aria-hidden="true"><svg viewBox="0 0 600 90" preserveAspectRatio="none"><path d="M0 80Q80 20 170 65T340 48T600 60V90H0Z" fill="#e5e8dc"/><path d="M0 90Q120 54 240 76T480 62T600 80V90Z" fill="#d4dfd1"/></svg><span>✦</span><span>☀</span></div><div className="trail-track"><div className="trail-line"/><div className="trail-walker" style={{left: (10+active*20)+"%"}} aria-hidden="true"><svg viewBox="0 0 64 84" fill="none"><path d="M18 22Q10 1 31 2Q50 0 49 24L43 40H18Z" fill="#41352e"/><circle cx="32" cy="17" r="11" fill="#e8b99a"/><path d="M20 13Q22 0 39 5L45 16Q32 12 25 8Z" fill="#41352e"/><circle cx="29" cy="18" r="1" fill="#41352e"/><circle cx="36" cy="18" r="1" fill="#41352e"/><path d="M30 23q3 2 6 0" stroke="#a56e62" strokeLinecap="round"/><path d="M25 29Q32 26 40 30L48 53H17Z" fill="#a66d65"/><path className="girl-arm" d="M24 32L12 46" stroke="#e8b99a" strokeWidth="5" strokeLinecap="round"/><path d="M40 32l11 12" stroke="#e8b99a" strokeWidth="5" strokeLinecap="round"/><path className="girl-leg-one" d="M26 53l-2 23h-5" stroke="#42483e" strokeWidth="5" strokeLinecap="round"/><path className="girl-leg-two" d="M38 53l4 23h5" stroke="#42483e" strokeWidth="5" strokeLinecap="round"/><rect x="13" y="35" width="11" height="14" rx="3" fill="#b99b6c"/></svg></div>
 <div className="trail-stops">{stages.map((s,i)=><button type="button" key={s.label} aria-pressed={i===active} onClick={()=>{setPlaying(false);setActive(i)}}><span className="trail-dot"/><span>{s.label}</span></button>)}</div></div>
 <div className="trail-story" aria-live="polite"><span className="eyebrow">{stage.period}</span><h4>{stage.title}</h4><p>{stage.body}</p><div className="trail-actions"><button type="button" aria-pressed={playing} onClick={()=>setPlaying(v=>!v)}>{playing?"Pause journey":"Play journey"}</button><button type="button" disabled={active===0} onClick={()=>{setPlaying(false);setActive(a=>Math.max(0,a-1))}}>Previous</button><button type="button" disabled={active===stages.length-1} onClick={()=>{setPlaying(false);setActive(a=>Math.min(stages.length-1,a+1))}}>Next chapter</button></div></div>
 </div>
}
