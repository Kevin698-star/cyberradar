import moduleData from './modules.json';
import questionData from './questions.json';
import checkData from './checks.json';
export interface Question {id:number;moduleId:number;type:'multiple-choice'|'true-false'|'fill-blank'|'matching';question:string;options?:{id:string;text:string}[];correctAnswer?:string;pairs?:{left:string;right:string}[];explanation:string}
export interface ModuleData {id:number;title:string;content:string[];case:string;dimensions:{title:string;items:string[]}[]}
export const modules:ModuleData[]=moduleData;
export const questions=questionData as Question[];
export const checks=checkData as Question[];
export const names=['Radar humano','Álbum de amenazas','Mapa de canales','Termómetro emocional','Lupa de seguridad','Castillo digital','Ruta de legalidad'];
export const descriptions=['Comprende el engaño y activa tu radar digital.','Distingue seis formas de ingeniería social.','Explora las vías por las que llegan las amenazas.','Reconoce la presión antes de actuar.','Examina mensajes y detecta detalles sospechosos.','Construye hábitos que protegen tus cuentas.','Conoce tus derechos y las rutas de reporte.'];
