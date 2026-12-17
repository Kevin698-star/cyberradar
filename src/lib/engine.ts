import type {Question} from '../data/index.ts';
export type Answer = string | Record<string,string>;
export type Answers = Record<number,Answer>;
export function correct(q:Question,a:Answer|undefined):boolean {
 return q.type==='matching' ? typeof a==='object' && !!q.pairs?.length && q.pairs.every(p=>a[p.left]===p.right) : typeof a==='string' && a===q.correctAnswer;
}
export function ready(q:Question,a:Answer|undefined):boolean {
 if(q.type==='matching') return typeof a==='object' && !!q.pairs?.length && q.pairs.every(p=>q.pairs!.some(r=>r.right===a[p.left])) && new Set(Object.values(a)).size===q.pairs.length;
 return typeof a==='string' && !!q.options?.some(o=>o.id===a);
}
export function count(qs:Question[],answers:Answers){return qs.filter(q=>correct(q,answers[q.id])).length;}
export function grade(practice:number,final:number){return Math.round((25*practice/14+75*final/35)*100)/100;}
export function medal(p:number){return p>=90?'Oro':p>=75?'Plata':p>=60?'Bronce':'En formación';}
export function shuffled<T>(items:T[],seed:number):T[]{const a=[...items];let x=(seed>>>0)||1;for(let i=a.length-1;i>0;i--){x=(Math.imul(x,1664525)+1013904223)>>>0;const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]];}if(a.length>1&&a.every((v,i)=>v===items[i]))a.push(a.shift()!);return a;}
export interface Attempt {date:string;practice:number;final:number;score:number;level:string;answers:Answers;practiceAnswers:Answers;byModule:number[];rating?:number}
export interface Profile {id:string;alias:string;grade:string;completed:number[];practice:Answers;draft:Answers;attempts:Attempt[];diagnostic?:number;activityDone?:number[];caseDone?:number[];bookmarks?:Record<number,number>}
export interface Store {active:string;profiles:Profile[]}
export const empty:Store={active:'',profiles:[]};
export function load():Store {try {const raw=localStorage.getItem('cyberradar-v1');if(!raw)return empty;const s=JSON.parse(raw) as Store;return Array.isArray(s.profiles)&&typeof s.active==='string'?s:empty;}catch{return empty;}}
export function csv(rows:(string|number)[][]){return '\ufeff'+rows.map(row=>row.map(value=>{let s=String(value);if(typeof value==='string'&&/^[\s]*[=+\-@]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';}).join(';')).join('\r\n');}
