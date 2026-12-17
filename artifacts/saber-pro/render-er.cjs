const fs=require('fs'),p=require('path');
const sharp=require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1111-570-0_26.1111.570.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/sharp');
// Nombre, grupo, FK [campo, entidad destino, nulo, único], campos de negocio, restricciones.
const T=[
['areas_saber_pro',0,[],['nombre (unique)','descripcion','orden'],[]],
['competencias_saber_pro',0,[['area_id',1]],['nombre','orden'],[]],
['afirmaciones_saber_pro',0,[['competencia_id',2]],['nombre','orden'],[]],
['evidencias_saber_pro',0,[['afirmacion_id',3]],['nombre','orden'],[]],
['cursos_saber_pro',1,[['area_id',1],['docente_id',15]],['nombre','codigo (unique, 8)','activo'],[]],
['inscripciones_curso_saber_pro',1,[['estudiante_id',15],['curso_id',5]],['fecha'],['unique(estudiante_id, curso_id)']],
['contenidos_banco_saber_pro',2,[['area_id',1],['docente_id',15],['competencia_id',2,true],['afirmacion_id',3,true],['evidencia_id',4,true]],['tipo','estado','parte','enunciado'],[]],
['simulacros_saber_pro',3,[['curso_id',5]],['titulo','num_preguntas','tiempo_limite_minutos','intentos_maximos'],[]],
['distribuciones_simulacro_saber_pro',3,[['simulacro_id',8],['competencia_id',2,true],['afirmacion_id',3,true]],['parte (nulo)','cantidad'],[]],
['simulacro_preguntas_saber_pro',3,[['simulacro_id',8],['contenido_id',7]],['orden'],['unique(simulacro_id, contenido_id)']],
['presentaciones_simulacro_saber_pro',4,[['simulacro_id',8],['estudiante_id',15]],['intento','estado','bloqueada','expira_en'],['unique(simulacro_id, estudiante_id, intento)']],
['presentacion_preguntas_saber_pro',4,[['presentacion_id',11],['contenido_id',7]],['orden','datos (JSON)'],['unique(presentacion_id, orden)','unique(presentacion_id, contenido_id)']],
['respuestas_presentacion_saber_pro',4,[['presentacion_id',11],['pregunta_id',12,false,true]],['respuesta (JSON)','correctas','total_items','es_evaluable'],['pregunta_id: OneToOne','respuesta única, no se reescribe']],
['solicitudes_desbloqueo_saber_pro',4,[['presentacion_id',11],['atendida_por_id',15,true]],['motivo','estado','creada_en','atendida_en'],['solo una pendiente por presentación']],
['users',5,[],['rol'],[]]
];
const groups=['Catálogo académico','Cursos e inscripciones','Banco de contenido','Configuración de simulacro','Presentación y desbloqueo'];
let m='erDiagram\n  direction LR\n';
for(let i=0;i<T.length;i++){
 const [name,g,fks,fields,notes]=T[i];
 m+=`\n  %% E${String(i+1).padStart(2,'0')} · ${groups[g]||'Entidad externa'}\n  ${name} {\n    bigint id PK\n`;
 for(const [fk,,nul,one]of fks)m+=`    bigint ${fk} FK${one?', UK':''}${nul?' "nulo"':one?' "OneToOne; respuesta única"':''}\n`;
 for(const field of fields){let nameField=field.split(' ')[0];let type=['orden','num_preguntas','tiempo_limite_minutos','intentos_maximos','intento','cantidad','correctas','total_items'].includes(nameField)?'int':['activo','bloqueada','es_evaluable'].includes(nameField)?'boolean':field.includes('JSON')?'json':nameField.endsWith('_en')||nameField==='fecha'?'datetime':'string';m+=`    ${type} ${nameField}${field.includes('unique')?' UK':''}${field.includes('(')?` "${field.slice(field.indexOf('(')+1,-1)}"`:''}\n`;}
 m+='  }\n';for(const note of notes)m+=`  %% ${name}: ${note}\n`;
}
for(let i=0;i<T.length;i++)for(const [fk,target,nul,one]of T[i][2])m+=`  ${T[target-1][0]} ${nul?'|o':'||'}--${one?'o|':'o{'} ${T[i][0]} : "${fk}${one?' (1:1)':''}"\n`;
m+='\n  %% N:M users(estudiante) / cursos resuelta por inscripciones.\n  %% 1:1 de respuesta: cada respuesta pertenece a una pregunta; una pregunta tiene 0..1 respuesta.\n  %% Restricción condicional: UNIQUE(presentacion_id) WHERE estado = pendiente.\n';
fs.writeFileSync(p.join(__dirname,'modelo-er-saber-pro.mmd'),m);
const blue='#1D4ED8',gray='#64748B';
const tx=(x,y,s,z=27,c='#1E293B',w=400,font='Arial, sans-serif')=>`<text x="${x}" y="${y}" font-family="${font}" font-size="${z}" fill="${c}" font-weight="${w}">${s}</text>`;
const r=(x,y,w,h,fill,stroke)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
// Cada relación termina en una referencia E## a la tabla destino. Pata de gallo a la izquierda (hija).
function rel(x,y,target,nul,one){let s=`<path d="M${x} ${y}H${x+120}" stroke="${blue}" stroke-width="2" fill="none"/>`;
if(one)s+=`<path d="M${x+12} ${y-10}V${y+10}" stroke="${blue}" stroke-width="2"/>`;
else s+=`<path d="M${x} ${y-11}L${x+19} ${y}L${x} ${y+11}" stroke="${blue}" stroke-width="2" fill="none"/>`;
s+=`<circle cx="${x+32}" cy="${y}" r="6" fill="white" stroke="${blue}" stroke-width="2"/>`;
s+=`<path d="M${x+100} ${y-11}V${y+11}" stroke="${blue}" stroke-width="2"/>`;
s+=nul?`<circle cx="${x+84}" cy="${y}" r="6" fill="white" stroke="${blue}" stroke-width="2"/>`:`<path d="M${x+85} ${y-11}V${y+11}" stroke="${blue}" stroke-width="2"/>`;
s+=`<path d="M${x+121} ${y-5}L${x+131} ${y}L${x+121} ${y+5}" fill="none" stroke="${blue}" stroke-width="2"/>`;
return s+tx(x+143,y+9,`E${String(target).padStart(2,'0')}`,25,blue,700);}
let s=`<svg xmlns="http://www.w3.org/2000/svg" width="420mm" height="297mm" viewBox="0 0 4200 2970" role="img" aria-labelledby="title desc"><title id="title">Modelo entidad-relación del módulo Saber Pro</title><desc id="desc">Catorce tablas agrupadas y users externo. Relaciones crow's foot mediante referencias E01 a E15. Todas las claves foráneas y restricciones únicas indicadas.</desc><rect width="4200" height="2970" fill="white"/>`;
s+=tx(50,75,'Modelo entidad-relación del módulo Saber Pro',44,'#0F172A',700);
s+=tx(50,125,'14 tablas del módulo · PK y FK completas según alcance solicitado · máximo 4 campos de negocio por tabla',28,gray);
s+=r(30,165,4140,2330,'white','#94A3B8')+tx(55,205,'Módulo Saber Pro',28,blue,700);
for(let g=0;g<5;g++){
const x=55+g*820;s+=r(x,230,795,2235,g%2?'#F8FAFC':'#EFF6FF','#CBD5E1')+tx(x+17,275,groups[g],g===4?29:30,blue,700);
let y=310;
T.forEach(([name,group,fks,fields,notes],i)=>{if(group!==g)return;const h=105+42*(1+fks.length+fields.length)+notes.length*34+18;
s+=r(x+15,y,765,h,'white','#94A3B8')+r(x+15,y,765,62,'#DBEAFE','#94A3B8');
s+=tx(x+28,y+39,`E${String(i+1).padStart(2,'0')}  ${name}`,name.length>32?21:23,blue,700,'Consolas, monospace');
let yy=y+104;s+=tx(x+32,yy,'PK id',27,blue,700);yy+=42;
for(const [fk,target,nul,one]of fks){s+=tx(x+32,yy,`FK ${fk}${nul?' (nulo)':''}`,25,'#334155',500)+rel(x+560,yy-8,target,nul,one);yy+=42;}
for(const field of fields){s+=tx(x+32,yy,field,27);yy+=42;}
for(const note of notes){s+=tx(x+32,yy,note,note.length>40?23:25,blue,500);yy+=34;}
y+=h+28;
});}
s+=r(35,2530,650,240,'#F1F5F9','#64748B')+tx(55,2573,'Entidad externa · fuera del módulo',27,gray,700)+tx(55,2625,'E15  users',30,gray,700,'Consolas, monospace')+tx(55,2675,'PK id',28,gray,700)+tx(55,2720,'rol',28,gray);
s+=tx(740,2570,'Leyenda · relaciones por referencia',31,blue,700);
s+=tx(740,2620,'Cada FK enlaza con E##: identificador de su tabla padre; la flecha apunta al padre.',28);
s+=rel(755,2670,1,false,false)+tx(1045,2680,'hija 0..N ↔ padre 1 (FK obligatoria)',28);
s+=rel(2310,2670,2,true,false)+tx(2600,2680,'hija 0..N ↔ padre 0..1 (FK nula)',28);
s+=rel(755,2730,12,false,true)+tx(1045,2740,'hija 0..1 ↔ padre 1 · relación 1:1 / OneToOne',28);
s+=tx(740,2810,'N:M estudiante–curso resuelta por inscripciones. Los roles docente/estudiante referencian users.',28,gray);
s+=tx(55,2870,'Respuesta única: no se reescribe. Una pregunta puede estar aún sin respuesta (0..1); cada respuesta tiene una sola pregunta.',28,blue);
s+=tx(55,2920,'Desbloqueo: solo una pendiente por presentación · UNIQUE(presentacion_id) WHERE estado = pendiente.',28,blue);
s+='</svg>';
fs.writeFileSync(p.join(__dirname,'modelo-er-saber-pro.svg'),s);
sharp(Buffer.from(s),{density:72}).resize(4961,3508).withMetadata({density:300}).png().toFile(p.join(__dirname,'modelo-er-saber-pro.png')).then(()=>sharp(p.join(__dirname,'modelo-er-saber-pro.png')).resize(1800).toFile(p.join(__dirname,'modelo-er-preview.png'))).then(()=>console.log('A3 horizontal · 4961 × 3508 · 300 dpi; 14 tablas + users; '+T.reduce((n,t)=>n+t[2].length,0)+' FK'));

