import type {ModuleData} from '../data';
import {expansion} from './expansion.ts';
import {deeperLearning} from './deeperLearning.ts';

export type Page={title:string;paragraphs:string[];kind?:'opening'|'end'|'extension';tip?:string};
export function createPages(m:ModuleData):Page[]{
  const introCount=m.id===1?3:m.id===5?2:1;
  const pages:Page[]=[{title:'',paragraphs:[],kind:'opening'}];
  const intro=m.content.slice(0,introCount);
  // Keep each paragraph intact and all content readable, even with font scaling.
  let group:string[]=[];let length=0;
  for(const text of intro){if(group.length&&length+text.length>750){pages.push({title:'Para comprender',paragraphs:group});group=[];length=0;}group.push(text);length+=text.length;}
  if(group.length)pages.push({title:'Para comprender',paragraphs:group});
  const remaining=m.content.slice(introCount);
  if(m.id===2||m.id===3){
    for(let i=0;i<remaining.length;i+=2){const line=remaining[i];const sep=line.indexOf(' — ');pages.push({title:sep>=0?line.slice(0,sep):'En detalle',paragraphs:[sep>=0?line.slice(sep+3):line,...remaining.slice(i+1,i+2)]});}
    if(m.id===3)pages.push({title:'SMS / MMS',paragraphs:['Los mensajes de texto y multimedia pueden utilizarse para enviar enlaces fraudulentos o solicitar información privada.','Si recibes un aviso inesperado sobre una entrega o un bloqueo, confirma el mensaje directamente con la entidad. No compartas códigos ni contraseñas.']});
  }else{
    for(let i=0;i<remaining.length;i+=2){pages.push({title:m.id===1?'Conceptos clave':m.id===4?'Reconoce la manipulación':m.id===5?'Señales de alerta':m.id===6?'Capas de protección':'Marco legal y orientación',paragraphs:remaining.slice(i,i+2)});}
  }
  pages.push(...(expansion[m.id]??[]));
  pages.push(...(deeperLearning[m.id]??[]));
  pages.push({title:'Ponlo en práctica',paragraphs:['Ahora es tu turno: explora la actividad interactiva de este capítulo, analiza el caso y responde las preguntas de Nexo.'],kind:'end'});
  return pages;
}
