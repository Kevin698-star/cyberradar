import {useState,type ReactNode} from 'react';
import {ShieldCheck,Mail,MessageCircle,Phone,Smartphone,Globe,Gift,UserRound,QrCode,Search,Lock,KeyRound,RefreshCw,Clock,AlertTriangle,FileCheck2,Eye,LifeBuoy,CheckCircle2,ArrowRight,Radar,Brain,Scale,Users,Usb,BookOpen,Heart,Wifi,ShieldAlert} from 'lucide-react';
import type {LucideIcon} from 'lucide-react';
import type {Page} from '../lib/book';
import student from '../assets/photos/student-phone.webp';
import email from '../assets/photos/email.webp';
import sms from '../assets/photos/sms.webp';
import call from '../assets/photos/call.webp';
import usb from '../assets/photos/usb.webp';
import qr from '../assets/photos/qr.webp';
import friends from '../assets/photos/friends.webp';
import think from '../assets/photos/think.webp';
import inspect from '../assets/photos/inspect.webp';
import mfa from '../assets/photos/mfa.webp';
import teacher from '../assets/photos/teacher.webp';
import community from '../assets/photos/community.webp';

import gaming from '../assets/photos/gaming.webp';
import teamArt from '../assets/photos/team-art.webp';
const photos={student,email,sms,call,usb,qr,friends,think,inspect,mfa,teacher,community,gaming,teamArt};
export type PhotoName=keyof typeof photos;
const captions:Record<PhotoName,string>={student:'Una solicitud inesperada merece una segunda mirada.',email:'Comprueba quién envía el correo, no solo su apariencia.',sms:'Nunca compartas códigos de seguridad por mensaje.',call:'Verifica las llamadas inesperadas por una vía independiente.',usb:'Una memoria desconocida no debe conectarse al equipo.',qr:'Comprueba la procedencia y el destino de un QR.',friends:'La confianza se protege verificando la solicitud.',think:'Detenerse a pensar es una habilidad de seguridad.',inspect:'Observa el contexto, el remitente y la dirección.',mfa:'Combina contraseñas únicas y una segunda comprobación.',teacher:'Busca ayuda de un adulto o responsable de confianza.',community:'La seguridad digital también protege a tu comunidad.',gaming:'Las recompensas en videojuegos también deben verificarse.',teamArt:'El aprendizaje en equipo fortalece la seguridad de todos.'};
export const coverPhotos:PhotoName[]=['student','usb','sms','think','inspect','mfa','teacher'];
export const casePhotos:PhotoName[]=['student','usb','sms','call','inspect','friends','teacher'];
const sequences:PhotoName[][]=[
 ['student','teamArt','think','mfa','community','email','friends','mfa','sms','student','community','mfa','teacher','friends','mfa','community','teacher','sms','friends','gaming','teacher','friends','inspect','email','think','teacher','think','teacher'],
 ['usb','email','email','sms','call','usb','teacher','qr','inspect','call','gaming','friends','qr','think','email','mfa','sms','call','gaming','teacher','qr','inspect','friends','teacher','qr','usb','think','community'],
 ['sms','gaming','email','friends','sms','call','inspect','sms','qr','email','sms','call','friends','email','email','inspect','friends','community','sms','sms','call','call','inspect','email','mfa','qr','think','teacher'],
 ['think','call','sms','teacher','student','sms','teacher','call','gaming','think','think','sms','teacher','call','student','gaming','friends','call','community','gaming','email','teacher','student','inspect','think','friends','call','friends'],
 ['inspect','email','inspect','email','sms','email','inspect','usb','think','mfa','inspect','email','inspect','sms','mfa','email','mfa','inspect','sms','call','mfa','friends','email','inspect','teacher','think','email','teacher'],
 ['mfa','community','mfa','friends','mfa','mfa','call','email','teacher','mfa','mfa','mfa','mfa','mfa','mfa','sms','mfa','student','teacher','email','teacher','student','qr','gaming','inspect','call','community','community'],
 ['teacher','community','mfa','usb','friends','teacher','community','usb','inspect','teacher','friends','community','friends','teacher','mfa','usb','friends','inspect','teacher','inspect','email','teacher','teacher','community','friends','think','community','community'],
];
export function photoFor(id:number,index:number):PhotoName{return sequences[id-1]?.[index]??coverPhotos[id-1]??'student';}
export function PhotoPlate({name,variant='landscape',caption=true}:{name:PhotoName;variant?:'landscape'|'polaroid'|'mini'|'cover';caption?:boolean}){
 return <figure className={`photo-plate photo-${variant} photo-name-${name}`}><div className="photo-picture"><img src={photos[name]} alt={captions[name]} draggable={false}/><span className="photo-tag">ESCENA ILUSTRATIVA</span></div>{caption&&<figcaption>{captions[name]}</figcaption>}</figure>;
}
const iconSets: {title:string;label:string;icon:LucideIcon}[][]=[
 [{title:'Observa',label:'¿Qué te piden?',icon:Eye},{title:'Comprueba',label:'Confirma por otra vía',icon:Search},{title:'Decide',label:'Protege tus datos',icon:ShieldCheck}],
 [{title:'Phishing',label:'Correo',icon:Mail},{title:'Smishing',label:'SMS',icon:Smartphone},{title:'Vishing',label:'Voz',icon:Phone},{title:'Baiting',label:'Cebo',icon:Gift},{title:'Pretexting',label:'Historia',icon:UserRound},{title:'Quishing',label:'QR',icon:QrCode}],
 [{title:'Correo',label:'Credenciales',icon:Mail},{title:'Redes',label:'Identidad',icon:Users},{title:'Mensajes',label:'Códigos',icon:MessageCircle},{title:'Llamadas',label:'Datos privados',icon:Phone},{title:'Web',label:'Datos de acceso',icon:Globe},{title:'SMS/MMS',label:'Enlaces',icon:Smartphone}],
 [{title:'Urgencia',label:'Prisa impuesta',icon:Clock},{title:'Autoridad',label:'Falsa jerarquía',icon:UserRound},{title:'Miedo',label:'Amenazas',icon:AlertTriangle},{title:'Curiosidad',label:'Cebo atractivo',icon:Eye}],
 [{title:'Remitente',label:'¿Es oficial?',icon:Mail},{title:'Enlace',label:'¿Coincide el dominio?',icon:Globe},{title:'Archivo',label:'¿Lo esperabas?',icon:FileCheck2},{title:'Petición',label:'¿Tiene sentido?',icon:Search}],
 [{title:'Contraseñas',label:'Largas y únicas',icon:KeyRound},{title:'2FA',label:'Factor adicional',icon:Lock},{title:'Actualización',label:'Corrige fallos',icon:RefreshCw},{title:'Verificación',label:'Canal independiente',icon:ShieldCheck}],
 [{title:'Detecta',label:'Sin invadir datos',icon:Eye},{title:'Conserva',label:'Solo lo recibido',icon:FileCheck2},{title:'Pide ayuda',label:'Adulto o colegio',icon:Heart},{title:'Reporta',label:'Canales oficiales',icon:Scale}],
];
const diagramTitles=['TU RADAR EN TRES PASOS','LAS SEIS AMENAZAS','MAPA DE CANALES','DISPARADORES EMOCIONALES','INSPECCIÓN DE UN MENSAJE','TU DEFENSA EN CAPAS','RUTA DE ACTUACIÓN'];
export function ChapterInfographic({id,small=false}:{id:number;small?:boolean}){
 const entries=iconSets[id-1]??iconSets[0];
 return <figure className={`chapter-diagram diagram-${id} ${small?'diagram-small':''}`}><figcaption>{diagramTitles[id-1]}</figcaption><div className="diagram-items">{entries.map(({title,label,icon:Icon},i)=><div className="diagram-item" key={title}><div className="diagram-symbol"><Icon size={small?21:28} strokeWidth={2}/></div><div><b>{title}</b><small>{label}</small></div>{(id===1||id===7)&&i<entries.length-1&&<ArrowRight className="diagram-arrow" size={18}/>}</div>)}</div></figure>;
}
export function IllustratedReading({page,id,index,children}:{page:Page;id:number;index:number;children:ReactNode}){
 const compact=page.paragraphs.join(' ').length>350;
 return <div className={`illustrated-reading layout-${index%3} ${compact?'text-heavy':''}`}><div className="lesson-photo"><PhotoPlate name={photoFor(id,index)} variant={compact||index%3!==0?'polaroid':'landscape'}/></div><div className="lesson-copy">{children}</div>{!compact&&index%3===2&&<ChapterInfographic id={id} small/>}</div>;
}
const challenges=[
 {q:'Un amigo envía un video inesperado sobre ti. ¿Qué haces?',a:['Abro el video sin preguntar.','Confirmo con mi amigo por otra vía.'],good:1,why:'Verificar de manera independiente ayuda a evitar engaños y cuentas suplantadas.'},
 {q:'Encuentras una USB sin dueño en el colegio. ¿Qué haces?',a:['La entrego a coordinación sin conectarla.','La conecto para buscar al dueño.'],good:0,why:'La memoria puede contener software dañino. No necesitas conectarla para devolverla.'},
 {q:'Te piden reenviar un código de inicio de sesión. ¿Qué haces?',a:['Lo reenvío si parece un conocido.','No lo comparto y verifico el contacto.'],good:1,why:'El código es privado y puede permitir un acceso no autorizado.'},
 {q:'Una llamada impone un plazo de cinco minutos. ¿Qué haces?',a:['Me detengo y verifico con una fuente independiente.','Cumplo antes de que venza el plazo.'],good:0,why:'La urgencia puede ser una estrategia de manipulación; recupera tiempo para decidir.'},
 {q:'Una página falsa tiene HTTPS. ¿Eso la vuelve legítima?',a:['Sí, el candado lo garantiza.','No. Debo verificar también el dominio y el contexto.'],good:1,why:'HTTPS protege la conexión, no la intención de quien administra la página.'},
 {q:'Una contraseña se filtra. ¿Qué reduce el daño a otras cuentas?',a:['Tener claves únicas y activar 2FA.','Usar la misma clave en todas partes.'],good:0,why:'Las claves únicas reducen el efecto dominó; 2FA añade otra defensa.'},
 {q:'Detectas un portal falso del colegio. ¿Qué debes hacer?',a:['Probar claves de compañeros para investigar.','Avisar al responsable sin acceder a información ajena.'],good:1,why:'Reportar sin invadir datos protege a la comunidad y respeta la autorización.'},
];
export function QuickChallenge({id}:{id:number}){const [answer,setAnswer]=useState<number|null>(null);const c=challenges[id-1];return <aside className="quick-challenge"><div className="challenge-title"><ShieldAlert size={19}/> RETO RELÁMPAGO · SIN NOTA</div><p><b>{c.q}</b></p>{c.a.map((a,i)=><button key={a} className={answer===i?(i===c.good?'right':'wrong'):''} type="button" aria-pressed={answer===i} onClick={()=>setAnswer(i)}>{answer===i?(i===c.good?<CheckCircle2 size={17}/>:<AlertTriangle size={17}/>):<span className="challenge-circle"/>}{a}</button>)}{answer!==null&&<p className="challenge-feedback" role="status"><b>{answer===c.good?'¡Bien hecho!':'Piénsalo otra vez.'}</b> {c.why}</p>}</aside>}

// Original, chapter-specific illustrations; no image links or external resources.
export function MissionArt({id}:{id:number}){
 const symbols=[Radar,ShieldAlert,Smartphone,Brain,Search,Lock,Scale];const Icon=symbols[id-1]??Radar;
 return <figure className={`mission-art mission-${id}`}><svg viewBox="0 0 200 180" aria-hidden="true" fill="none"><rect x="8" y="8" width="184" height="164" rx="12" fill="currentColor" opacity=".045"/>
 {id===1&&<><circle cx="100" cy="86" r="67" stroke="currentColor" opacity=".24" strokeDasharray="2 5"/>{[25,43,60].map(r=><circle key={r} cx="100" cy="86" r={r} stroke="currentColor" opacity=".45"/>)}<path d="M100 86 L145 44 A61 61 0 0 1 159 99Z" fill="currentColor" opacity=".22" className="radar-wedge"/><path d="M40 86H160M100 26V146" stroke="currentColor" opacity=".2"/><circle cx="57" cy="55" r="6" fill="#ecaa3a"/><circle cx="144" cy="113" r="5" fill="#ef6e60"/><g transform="translate(83 69)"><ShieldCheck size={34} strokeWidth={2.2}/></g></>}
 {id===2&&<>{[Mail,Smartphone,Phone,Gift,UserRound,QrCode].map((I,i)=><g key={i} transform={`translate(${23+i%3*55} ${31+Math.floor(i/3)*69}) rotate(${i%2?4:-4} 22 25)`}><rect width="45" height="53" rx="7" fill="#fffaf2" stroke="currentColor" opacity=".95"/><rect x="3" y="3" width="39" height="7" rx="2" fill="currentColor" opacity=".2"/><g transform="translate(10 18)"><I size={25} strokeWidth={1.8}/></g></g>)}</>}
 {id===3&&<>{[Mail,Users,MessageCircle,Phone,Globe,Smartphone].map((I,i)=>{const a=(i*Math.PI/3)-Math.PI/2,x=100+71*Math.cos(a),y=88+62*Math.sin(a);return <g key={i}><path d={`M100 88 L${x} ${y}`} stroke="currentColor" strokeDasharray="3 4" opacity=".5"/><circle cx={x} cy={y} r="18" fill="#fffaf0" stroke="currentColor"/><g transform={`translate(${x-9} ${y-9})`}><I size={18}/></g></g>})}<rect x="79" y="53" width="42" height="70" rx="8" fill="currentColor"/><rect x="84" y="60" width="32" height="53" rx="4" fill="#fffdf3"/><g transform="translate(89 75)"><ShieldCheck size={22}/></g></>}
 {id===4&&<><rect x="55" y="22" width="32" height="111" rx="16" fill="#fffaf0" stroke="currentColor" strokeWidth="2"/><circle cx="71" cy="133" r="24" fill="#e96d67" stroke="currentColor" strokeWidth="2"/><rect x="65" y="43" width="12" height="91" rx="6" fill="#e96d67"/>{[40,69,98].map((y,i)=><g key={y}><path d={`M94 ${y}h12`} stroke="currentColor" strokeWidth="2"/><rect x="112" y={y-6} width={52-i*10} height="12" rx="3" fill={['#e96d67','#edb85b','#63b69c'][i]}/></g>)}<g transform="translate(123 125)"><Clock size={27}/></g></>}
 {id===5&&<><rect x="28" y="29" width="115" height="112" rx="8" fill="#fffaf0" stroke="currentColor" strokeWidth="2"/><rect x="38" y="42" width="94" height="14" rx="3" fill="currentColor" opacity=".2"/>{[67,81,95,109,123].map((y,i)=><rect key={y} x="39" y={y} width={i===2?78:65} height="4" rx="2" fill={i===2?'#e66b58':'currentColor'} opacity={i===2?1:.35}/>)}<circle cx="127" cy="87" r="35" fill="#e4f3ee" fillOpacity=".55" stroke="currentColor" strokeWidth="6"/><path d="M151 112L177 139" stroke="currentColor" strokeWidth="12" strokeLinecap="round"/><g transform="translate(112 73)"><AlertTriangle size={29}/></g></>}
 {id===6&&<><path d="M30 153V51H44V34H61V51H76V34H92V51H108V34H124V51H139V34H156V51H171V153Z" fill="currentColor" opacity=".17" stroke="currentColor" strokeWidth="2"/>{[72,94,116,138].map(y=><path key={y} d={`M30 ${y}H171`} stroke="currentColor" opacity=".55"/>)}<path d="M54 52V72M85 52V72M130 52V72M66 72V94M112 72V94M155 72V94M55 94V116M91 94V116M142 94V116" stroke="currentColor" opacity=".45"/><path d="M76 153V118Q100 88 124 118V153" fill="currentColor"/><g transform="translate(86 116)" stroke="#fffaf0"><Lock size={28}/></g><g transform="translate(79 48)"><ShieldCheck size={43}/></g></>}
 {id===7&&<><path d="M100 28V151" stroke="currentColor" strokeWidth="2" strokeDasharray="3 5"/>{[Eye,FileCheck2,Heart,Scale].map((I,i)=><g key={i} transform={`translate(${i%2?112:22} ${14+i*36})`}><rect width="65" height="32" rx="5" fill="#fffaf0" stroke="currentColor"/><g transform="translate(7 6)"><I size={20}/></g><text x="47" y="22" fontSize="14" fontWeight="bold" fill="currentColor" textAnchor="middle">{i+1}</text></g>)}<g transform="translate(84 148)"><CheckCircle2 size={31}/></g></>}
 </svg><figcaption><Icon size={15}/>{diagramTitles[id-1]}</figcaption></figure>;
}
export function contextualTip(id:number,index:number){return captions[photoFor(id,index)];}
