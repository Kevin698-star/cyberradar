import {useState, type ReactNode, type CSSProperties} from 'react';
import {ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ShieldCheck, Sparkles, Smartphone, Lock, Mail, Search, Brain, Scale, Radar, Globe, Shield} from 'lucide-react';
import type {ModuleData} from '../data';
import {names, descriptions} from '../data';
import {createPages,type Page} from '../lib/book';

const palettes=['#147d79','#2766a0','#947028','#7850a1','#a04b44','#40794c','#93632c'];
const illustrations=[Radar,Shield,Globe,Brain,Search,Lock,Scale];

/** Original vector illustration, entirely offline. */
export function ChapterArt({id=1}:{id?:number}) {
  const Icon=illustrations[id-1]??ShieldCheck;
  const color=palettes[id-1]??palettes[0];
  return <div className="chapter-art" style={{'--chapter':color} as CSSProperties} aria-hidden="true">
    <div className="art-orbit orbit-outer"/><div className="art-orbit orbit-inner"/>
    <svg viewBox="0 0 320 210" className="art-lines"><path d="M40 55 C88 22 115 74 160 105 S235 165 283 151 M57 169 Q135 118 261 42" fill="none" stroke="currentColor" strokeWidth="1.3" strokeDasharray="4 6" opacity=".55"/><circle cx="40" cy="55" r="4" fill="currentColor"/><circle cx="283" cy="151" r="4" fill="currentColor"/><circle cx="261" cy="42" r="4" fill="currentColor"/></svg>
    <div className="art-device"><div className="device-notch"/><div className="device-emblem"><Icon size={62} strokeWidth={1.5}/></div><div className="device-lines"><i/><i/><i/></div></div>
    <span className="art-float art-one"><Mail size={26}/></span><span className="art-float art-two"><ShieldCheck size={28}/></span><span className="art-float art-three"><Smartphone size={26}/></span><span className="art-spark"><Sparkles size={26}/></span>
  </div>;
}

function Paragraph({text}:{text:string}){const match=text.match(/^([^:]{3,90}):\s+(.+)$/s);return match?<p><strong>{match[1]}:</strong> {match[2]}</p>:<p>{text}</p>}
function Leaf({children,number,side,chapter}:{children:ReactNode;number?:number;side:string;chapter:string}){return <article className={'book-leaf '+side}><header className="leaf-top"><span>CYBERRADAR</span><span>{chapter}</span></header><div className="leaf-content">{children}</div><footer className="leaf-bottom"><span>Cartilla digital · Seguridad en línea</span>{number!==undefined&&<b>{String(number).padStart(2,'0')}</b>}</footer></article>}
export function BookReader({module:m,onContinue,alreadyRead=false}:{module:ModuleData;onContinue:()=>void;alreadyRead?:boolean}){
  const pages=createPages(m);const total=Math.ceil(pages.length/2);const [spread,setSpread]=useState(0);const [direction,setDirection]=useState('forward');const [furthest,setFurthest]=useState(alreadyRead?total-1:0);
  const last=spread===total-1;const move=(delta:number)=>{const next=Math.min(total-1,Math.max(0,spread+delta));if(next===spread)return;setDirection(delta>0?'forward':'backward');setSpread(next);setFurthest(v=>Math.max(v,next));};
  function renderPage(p:Page|undefined):ReactNode{
    if(!p)return <div className="endpaper"><BookOpen size={46}/><span>Fin del capítulo</span></div>;
    if(p.kind==='opening')return <div className="chapter-opening"><span className="chapter-kicker">CAPÍTULO {String(m.id).padStart(2,'0')} / 07</span><h2>{m.title}</h2><ChapterArt id={m.id}/><p>{descriptions[m.id-1]}</p><div className="chapter-ribbon">{names[m.id-1]}</div></div>;
    if(p.kind==='end')return <div className="chapter-end"><CheckCircle2 size={58}/><h2>{p.title}</h2>{p.paragraphs.map((x,i)=><Paragraph text={x} key={i}/>)}<div className="book-note">Lectura, reflexión y acción. Recuerda: verifica antes de confiar.</div></div>;
    return <><span className="chapter-kicker">APRENDE · CAPÍTULO {m.id}</span><h2>{p.title}</h2><div className="leaf-rule"/>{p.paragraphs.map((x,i)=><Paragraph key={i} text={x}/>)}{p.paragraphs.join('').length<330&&<div className="small-art"><ChapterArt id={m.id}/></div>}</>;
  }
  return <section className="book-reader" style={{'--chapter':palettes[m.id-1]} as CSSProperties} aria-label={`Libro del módulo ${m.id}`} onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==='ArrowRight'){e.preventDefault();move(1)}if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}}} tabIndex={0}>
    <div className="book-toolbar"><div><BookOpen size={20}/><span>LECTURA DEL CAPÍTULO</span></div><span>Pliego {spread+1} de {total}</span></div>
    <div className="book-cover-edge"><div key={spread} className={'book-spread '+direction}>
      <Leaf side="left-leaf" chapter={`Capítulo ${m.id}`} number={spread*2+1}>{renderPage(pages[spread*2])}</Leaf>
      <Leaf side="right-leaf" chapter={names[m.id-1]} number={pages[spread*2+1]?spread*2+2:undefined}>{renderPage(pages[spread*2+1])}</Leaf>
    </div></div>
    <div className="book-controls"><button type="button" className="secondary" disabled={spread===0} onClick={()=>move(-1)}><ArrowLeft size={17}/> Anterior</button><div className="book-progress" aria-live="polite"><span>Páginas {spread*2+1}{pages[spread*2+1]?`–${spread*2+2}`:''} de {pages.length}</span><div className="book-dots">{Array.from({length:total},(_,i)=><button type="button" key={i} title={`Pliego ${i+1}`} aria-label={`Ir al pliego ${i+1}`} aria-current={spread===i?'page':undefined} disabled={i>furthest} className={i===spread?'current':i<=furthest?'visited':''} onClick={()=>{setDirection(i>spread?'forward':'backward');setSpread(i)}}/>)}</div></div>{last?<button type="button" className="primary" onClick={onContinue}>Ir a la actividad <ArrowRight size={17}/></button>:<button type="button" className="primary" onClick={()=>move(1)}>Siguiente <ArrowRight size={17}/></button>}</div>
  </section>;
}
