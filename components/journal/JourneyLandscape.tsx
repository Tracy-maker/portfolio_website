import type { ReactNode } from "react";

type LandmarkKind = string;
const palette = { wall:"#e5cfaa", trim:"#ad8e68", glass:"#8bb0b4", roof:"#a77768", leaf:"#759a78", dark:"#507860", light:"#adc092" };

function Shadow(){return <ellipse cy="0" rx="8.5" ry="1.6" fill="#647e61" opacity=".16"/>}
function Window({x,y,w=1.7,h=2.2}:{x:number;y:number;w?:number;h?:number}){return <g><rect x={x} y={y} width={w} height={h} rx=".2" fill="#8aaeb2" stroke="#f3e9d6" strokeWidth=".28"/><path d={`M${x+w/2} ${y+.2}v${h-.4}`} stroke="#e8efeb" strokeWidth=".16"/></g>}
function Tree({x,y,s=1,flower=false,koala=false}:{x:number;y:number;s?:number;flower?:boolean;koala?:boolean}){return <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy="0" rx="3.2" ry=".8" fill="#648361" opacity=".15"/><path d="M0 0Q-.4-4 .2-9M0-4l-2-2M.1-5l2-2" stroke="#927c61" strokeWidth=".65" fill="none" strokeLinecap="round"/><g fill={flower?"#a69acb":"#88aa87"}><ellipse cx="-2.3" cy="-7.8" rx="2.5" ry="2.2"/><ellipse cx="1.8" cy="-8.3" rx="2.7" ry="2.3"/><ellipse cy="-10" rx="2.8" ry="2.4"/></g><g fill={flower?"#c6b7e1":"#abc6a0"}><ellipse cx="-1.8" cy="-10" rx="1.8" ry="1.3"/><ellipse cx="2" cy="-9" rx="1.7" ry="1.3"/></g>{flower&&<g fill="#e5d8f1"><circle cx="-3" cy="-8" r=".3"/><circle cx="1.8" cy="-10.6" r=".35"/><circle cx="3" cy="-7.5" r=".32"/></g>}{koala&&<g transform="translate(.1 -4.7)"><ellipse cy=".5" rx="1.05" ry="1.5" fill="#9c9d9a"/><circle cx="-.95" cy="-1.2" r=".55" fill="#9c9d9a"/><circle cx=".95" cy="-1.2" r=".55" fill="#9c9d9a"/><circle cy="-.8" r=".85" fill="#b7b8b5"/><ellipse cy="-.7" rx=".25" ry=".35" fill="#555a58"/><path d="M-.5.2l.9.4" stroke="#6c7370" strokeWidth=".35" strokeLinecap="round"/></g>}</g>}
function Flowers({x,y,s=1}:{x:number;y:number;s?:number}){return <g transform={`translate(${x} ${y}) scale(${s})`}>{[-2,-.8,.7,2].map((a,i)=><g key={a}><path d={`M${a} 0q-.5-1 ${(i%2?.5:-.3)} -1.8`} stroke="#719468" strokeWidth=".22" fill="none"/><circle cx={a+(i%2?.5:-.3)} cy="-1.8" r=".38" fill={["#e1b74f","#b8a1ce","#f8e9c8","#d49b9f"][i]}/></g>)}</g>}
function Kangaroo({x,y,s=1}:{x:number;y:number;s?:number}){return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round"><path d="M-1.1-.4Q-3.2.8-5.2 0" stroke="#b58c65" strokeWidth=".7" fill="none"/><ellipse cx="-.6" cy="-1.7" rx="1.25" ry="1.65" fill="#b58c65"/><path d="M.1-2.6L1-4.5l.9.4-.6 2.6" fill="#b58c65"/><ellipse cx="1.45" cy="-4.4" rx=".95" ry=".65" fill="#bd9874"/><path d="M.95-4.8l-.3-1.5.6-.1.35 1.5m.05.05.4-1.6.55.15-.45 1.6" fill="#b58c65"/><circle cx="1.7" cy="-4.5" r=".14" fill="#493b32"/><path d="M-.6-.7L.5.15h1.2M.5-2.2l1.1.5" stroke="#9c785a" strokeWidth=".5" fill="none"/></g>}
function Bird({x,y,s=1}:{x:number;y:number;s?:number}){return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-2.3.4l-1.6.8 1.1-1.9" fill="#648d86"/><ellipse cx="-1" cy="-.5" rx="1.6" ry="1" fill="#76a59b"/><circle cx=".5" cy="-1.1" r=".8" fill="#f1d6a0"/><path d="M1.1-1.3l.9.4-.9.2" fill="#bc8c57"/><circle cx=".8" cy="-1.3" r=".13" fill="#485447"/></g>}
function Building({kind}:{kind:LandmarkKind}){
 let body:ReactNode;
 if(kind==="arrival") body=<g><path d="M-7-1h14v-5l-7-4-7 4Z" fill="#e3d0ae" stroke="#b39a77" strokeWidth=".2"/><path d="M-8-5.7 0-11l8 5.3-1 .9L0-9l-7 4.2Z" fill="#b27f72"/><rect x="-1.4" y="-4.1" width="2.8" height="4.1" rx=".3" fill="#a89578"/><Window x={-5.7} y={-4.8}/><Window x={3.7} y={-4.8}/><path d="M-6-11q5-3 11-2" fill="none" stroke="#759895" strokeWidth=".25" strokeDasharray=".6 .7"/><path d="M4-13.5l2.8.3-2.5 1.1.6-.7Z" fill="#759895"/></g>;
 else if(kind==="graduation") body=<g><path d="M-8-1v-6l2-1.3h12l2 1.3v6Z" fill="#e7d2a6" stroke="#b49a74" strokeWidth=".23"/><path d="M-8-7.2h16v.65h-16M-8-.7h16v.7h-16" fill="#b8a07a"/><rect x="-2.3" y="-11.3" width="4.6" height="10.5" rx=".2" fill="#e9d5aa" stroke="#b49a74" strokeWidth=".2"/><path d="M-2.7-11.1v-1h.8v.5h1v-.5h1.7v.5h1v-.5h.8v1.1Z" fill="#bd9f72"/><circle cy="-9.3" r=".65" fill="#f9f0db" stroke="#a88d68" strokeWidth=".18"/><path d="M0-9.3v-.4m0 .4h.4" stroke="#76684e" strokeWidth=".15"/>{[-6.5,-4.1,2.7,5.1].map(x=><path key={x} d={`M${x} -1.3v-3.5q.75-1.7 1.5 0v3.5Z`} fill="#8da39b" stroke="#f6e9cc" strokeWidth=".3"/>)}<path d="M-1.2-.8v-3.2q1.2-2.7 2.4 0v3.2Z" fill="#8c987f"/><path d="M-8-6.4h16" stroke="#c0a57b" strokeWidth=".25"/></g>;
 else if(kind==="festival") body=<g>{[-5,0,5].map((x,i)=><g key={x} transform={`translate(${x} 0)`}><rect x="-2.3" y="-4.6" width="4.6" height="4.6" fill="#f5e9d0"/><path d="M-2.8-4.6 0-8 2.8-4.6Z" fill={["#cc9786","#81a99b","#c5ad6b"][i]}/><rect x="-1.2" y="-3.8" width="2.4" height="2.2" fill="#a3b6a6"/><path d="M0-8v-1.6l1.5.6L0-8.5" stroke="#9f8468" strokeWidth=".25" fill="#d6b078"/></g>)}<path d="M-7-10Q0-7 7-10" fill="none" stroke="#a58a70" strokeWidth=".2"/>{[-5,-2,1,4].map((x,i)=><path key={x} d={`M${x} -9.1l.6 1.2.7-1.2Z`} fill={i%2?"#c99283":"#80a498"}/>)}</g>;
 else if(kind==="exchange") body=<g><rect x="-6.5" y="-5.9" width="13" height="5.9" rx=".3" fill="#e2ceb3"/><path d="M-7-5.8l7-3.1 7 3.1Z" fill="#779c9a"/><path d="M-1.4 0v-3.9h2.8V0" fill="#8da7a5"/><Window x={-5} y={-4.5}/><Window x={3.2} y={-4.5}/><g transform="translate(0 -10.4)" stroke="#719b99" strokeWidth=".24" fill="#c4d8cf"><circle r="2.1"/><ellipse rx=".9" ry="2.1" fill="none"/><path d="M-2.1 0h4.2M-1.7-1h3.4M-1.7 1h3.4" fill="none"/></g></g>;
 else {
 const claim=["intern","payments","global","analysis"].includes(kind),hollard=["insurance","planning"].includes(kind),tokio=kind==="today";
 const h=kind==="intern"?6:kind==="junior"?7.3:kind==="payments"?8.5:kind==="global"?10:kind==="analysis"?11:kind==="insurance"?9.5:kind==="planning"?11.5:13;
 const wall=claim?"#c9d6d0":hollard?"#e0c8ce":tokio?"#c6d9df":"#e5cbb0",roof=claim?"#719c9a":hollard?"#a88ca1":tokio?"#6e9cae":"#ad806a";
 body=<g><rect x="-6.8" y={-h+2.2} width="4.1" height={h-2.2} rx=".35" fill={wall} opacity=".88"/><rect x="-2.8" y={-h} width="9.2" height={h} rx=".35" fill={wall} stroke={roof} strokeWidth=".2"/><rect x="-3.15" y={-h-.5} width="9.9" height=".8" rx=".2" fill={roof}/><path d={`M-2.8 ${-h}l-1.6 1.1V0h1.6Z`} fill={roof} opacity=".3"/>{Array.from({length:Math.floor((h-1.7)/2.3)},(_,row)=>[-1.7,.9,3.5].map(x=><Window key={row+"-"+x} x={x} y={-h+1+row*2.3} h={1.6} w={1.8}/>))}<rect x=".55" y="-2" width="2.6" height="2" rx=".18" fill={roof}/><path d="M-7 0H7" stroke="#acaa8f" strokeWidth=".45"/>{tokio&&<path d={`M2 ${-h-.5}v-1.8l1.7.6L2 ${-h-1}`} fill="#c7a36a" stroke="#7c9ba3" strokeWidth=".18"/>}</g>
 }
 return <g><Shadow/>{body}</g>
}

export default function JourneyLandscape({stations,coords}:{stations:readonly {scene:string}[];coords:readonly number[][]}){
 return <>
 <rect width="100" height="100" fill="#e5ecdc"/>
 <path d="M0 0H100V12Q78 9 62 13T25 10Q10 5 0 12Z" fill="#cbdcc5"/>
 <path d="M0 0H20Q13 6 0 7ZM0 33Q18 29 30 34T58 32T100 35V39Q81 37 68 39T33 38T0 40ZM0 60Q20 56 37 60T75 59T100 64V68Q70 64 50 67T0 66Z" fill="#d6e3cb"/>
 <path d="M100 61Q90 67 93 75T84 88Q75 94 62 100H100Z" fill="#ecdab6"/>
 <path d="M100 65Q93 70 96 77T88 91Q81 96 71 100H100Z" fill="#8fbfc5"/>
 <path d="M100 70Q97 73 98 79T91 92Q84 97 77 100H100Z" fill="#75aeb8"/>
 <path d="M100 65Q93 70 96 77T88 91Q81 96 71 100M100 73Q97 77 98 82T91 94Q88 97 83 100" fill="none" stroke="#f9f4e2" strokeWidth=".42" strokeLinecap="round"/>
 <path d="M1 87Q11 83 21 88T43 88T65 92L70 100H0Z" fill="#c9dabe"/>
 <path d="M6 92Q18 88 30 92T58 93" stroke="#b3c9ab" strokeWidth=".4" fill="none"/>
 {[[6,14,.8],[24,15,.85],[49,13,.8],[74,14,.8],[96,13,1],[6,42,.85],[24,39,.72],[49,38,.78],[74,39,.7],[94,41,.72],[7,70,.78],[26,66,.8],[50,65,.8],[74,65,.7],[16,94,1],[39,92,.9],[58,94,.8]].map(([x,y,s],i)=><Tree key={i} x={x} y={y} s={s} flower={[1,3,7,12,16].includes(i)} koala={i===16||i===4}/>)}
 {[[8,29],[23,27],[48,30],[73,29],[96,29],[6,55],[27,55],[48,54],[75,56],[92,57],[20,82],[47,84],[73,86],[35,95]].map(([x,y],i)=><Flowers key={i} x={x} y={y}/>)}
 <Kangaroo x={9} y={90} s={1.1}/><Kangaroo x={15} y={89} s={.65}/><Kangaroo x={56} y={91} s={.9}/><Bird x={72} y={7} s={.85}/><Bird x={91} y={87} s={.85}/><Bird x={86} y={90} s={.65}/>
 <g fill="#f1e5c8" stroke="#a9a68e" strokeWidth=".15"><ellipse cx="89" cy="95" rx="1.1" ry=".5"/><ellipse cx="93" cy="94" rx=".8" ry=".35"/></g>
 {stations.map((station,i)=><g key={station.scene} transform={`translate(${coords[i][0]} ${coords[i][1]-2.6}) scale(.89)`}><Building kind={station.scene}/></g>)}
 </>
}
