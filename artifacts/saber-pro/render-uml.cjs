const fs=require('fs'),p=require('path');
const sharp=require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1111-570-0_26.1111.570.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/sharp');
const src=fs.readFileSync(p.join(__dirname,'render-er.cjs'),'utf8');
const tables=Function(src.slice(src.indexOf('const T='),src.indexOf('const groups='))+'return T;')();
const groups=['Catálogo académico','Cursos e inscripciones','Banco de contenido','Configuración de simulacro','Presentación y desbloqueo'];
let uml='@startuml\nleft to right direction\nhide methods\nhide circle\nskinparam shadowing false\nskinparam classBackgroundColor #FFFFFF\nskinparam classBorderColor #64748B\nskinparam packageBackgroundColor #EFF6FF\nskinparam ArrowColor #1D4ED8\n';
for(let g=0;g<6;g++){
uml+=`package "${groups[g]||'Fuera del módulo'}" {\n`;
tables.forEach(([name,group,fks,fields,notes])=>{if(group!==g)return;uml+=`  class ${name} <<${g===5?'external':'table'}>>${g===5?' #F1F5F9':''} {\n    id {PK}\n`;for(const [fk,,nul,one]of fks)uml+=`    ${fk} {FK${nul?', nullable':''}${one?', unique':''}}\n`;for(const field of fields)uml+=`    ${field}\n`;uml+='  }\n';for(const note of notes)uml+=`  note bottom of ${name} : ${note}\n`;});uml+='}\n';}
tables.forEach(([name,,fks])=>fks.forEach(([fk,target,nul,one])=>uml+=`${name} "${one?'0..1':'0..*'}" -- "${nul?'0..1':'1'}" ${tables[target-1][0]} : ${fk}\n`));
uml+='note "N:M estudiante–curso resuelta por inscripciones.\nRespuesta única, no se reescribe.\nSolo una solicitud pendiente por presentación.\n{unique(presentacion_id) si estado = pendiente}" as REGLAS\n@enduml\n';
fs.writeFileSync(p.join(__dirname,'modelo-uml-saber-pro.puml'),uml);
let svg=fs.readFileSync(p.join(__dirname,'modelo-er-saber-pro.svg'),'utf8');
// Reutiliza los mismos atributos, sustituyendo la simbología ER por etiquetas UML.
svg=svg.replace(/<svg[^>]*>/,'<svg xmlns="http://www.w3.org/2000/svg" width="420mm" height="297mm" viewBox="0 0 6000 4243" role="img" aria-labelledby="title">');
svg=svg.replace(/<desc[^>]*>[\s\S]*?<\/desc>/,'');
svg=svg.replace('Modelo entidad-relación del módulo Saber Pro','Modelo de datos UML del módulo Saber Pro');
svg=svg.replace('Modelo entidad-relación del módulo Saber Pro','Modelo de datos UML del módulo Saber Pro');
svg=svg.replace('14 tablas del módulo · PK y FK completas según alcance solicitado · máximo 4 campos de negocio por tabla','Diagrama de clases UML · 14 clases «table» + users «external» · atributos seleccionados');
// Las relaciones se muestran en un panel independiente, mediante presentaciones repetidas de las mismas clases.
svg=svg.replace(/<path[^>]*\/>/g,'').replace(/<circle[^>]*\/>/g,'');
svg=svg.replace(/<text[^>]*>E\d{2}<\/text>/g,'');
svg=svg.replace(/E\d{2}  /g,'');
svg=svg.replace(/>PK id<\//g,'>id {PK}</').replace(/>FK ([^<]+)<\//g,'>$1 {FK}</');
svg=svg.replace(/<rect x="35" y="2530"[\s\S]*<\/svg>/,'</svg>');
// Añade estereotipo al compartimento del nombre de cada clase.
svg=svg.replace(/(<text[^>]*font-family="Consolas, monospace"[^>]*>)([^<]+)(<\/text>)/g,'$1«table» $2$3');
// Separa verticalmente nombre y estereotipo para conservar legibilidad.
svg=svg.replace(/<text([^>]*)y="([\d.]+)"([^>]*)>«table» ([^<]+)<\/text>/g,(all,a,y,b,n)=>`<text${a}y="${Number(y)-17}"${b}>«table»</text><text${a}y="${Number(y)+10}"${b}>${n}</text>`);
svg=svg.replace('<rect width="4200" height="2970" fill="white"/>','<rect width="6000" height="4243" fill="white"/>');
svg=svg.replace('</svg>','');
const text=(x,y,s,z=26,col='#1E293B',weight=400)=>`<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="${z}" fill="${col}" font-weight="${weight}">${s}</text>`;
const rect=(x,y,w,h,fill='#FFFFFF',stroke='#94A3B8')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
svg+=rect(55,2570,1130,260,'#F1F5F9')+text(80,2615,'«external» · fuera del módulo',29,'#64748B',700)+text(80,2665,'users',32,'#64748B',700)+`<path d="M55 2690H1185" stroke="#94A3B8" stroke-width="2"/>`+text(80,2740,'id {PK}',29)+text(80,2790,'rol',29);
svg+=text(1250,2620,'Convenciones UML',34,'#1D4ED8',700)+text(1250,2680,'«table»: clase persistente · {PK}: clave primaria · {FK}: clave foránea',29)+text(1250,2740,'1: exactamente uno · 0..1: opcional, máximo uno · 0..*: cero o muchos',29)+text(1250,2800,'Las asociaciones son líneas continuas, sin pata de gallo.',29);
svg+=text(55,2930,'Lectura de las asociaciones',34,'#1D4ED8',700)+text(55,2990,'El panel derecho repite los nombres de las mismas clases para evitar cruces; no añade entidades.',29)+text(55,3050,'Cada extremo indica cuántas instancias de esa clase pueden vincularse a una instancia de la otra.',29)+text(55,3110,'La etiqueta central identifica la FK que implementa la asociación. No implica composición ni herencia.',29);
svg+=text(55,3230,'Restricciones del modelo',34,'#1D4ED8',700)+text(55,3300,'• N:M users(estudiante)–cursos resuelta por inscripciones_curso_saber_pro.',29)+text(55,3360,'• pregunta_id es OneToOne: una pregunta tiene 0..1 respuesta; cada respuesta pertenece a una pregunta.',29)+text(55,3420,'• Respuesta única, no se reescribe.',29)+text(55,3480,'• Solo una solicitud pendiente por presentación:',29)+text(95,3540,'{unique(presentacion_id) si estado = pendiente}',29,'#1D4ED8')+text(55,3630,'Se conservan los atributos y restricciones del diagrama anterior; máximo cuatro campos de negocio por clase.',28,'#64748B');
svg+=rect(4220,165,1740,3930,'#F8FAFC')+text(4250,215,'Asociaciones UML · multiplicidades',33,'#1D4ED8',700);
let row=0;
tables.forEach(([name,,fks])=>fks.forEach(([fk,target,nul,one])=>{const y=260+row++*143;const parent=tables[target-1][0];
svg+=rect(4240,y,700,100)+rect(5240,y,700,100,target===15?'#F1F5F9':'white');
svg+=text(4250,y+38,name,20,'#1E293B',600)+text(5250,y+38,parent,20,'#1E293B',600);
svg+=text(4255,y+77,'«table»',21,'#64748B')+text(5255,y+77,target===15?'«external»':'«table»',21,'#64748B');
svg+=`<path d="M4940 ${y+58}H5240" stroke="#1D4ED8" stroke-width="2"/>`;
svg+=text(4950,y+43,one?'0..1':'0..*',23,'#1D4ED8',600)+text(5170,y+43,nul?'0..1':'1',23,'#1D4ED8',600)+text(4950,y+91,fk,19,'#334155');
}));
svg+='</svg>';
fs.writeFileSync(p.join(__dirname,'modelo-uml-saber-pro.svg'),svg);
sharp(Buffer.from(svg),{density:72}).resize(4961,3508).withMetadata({density:300}).png().toFile(p.join(__dirname,'modelo-uml-saber-pro.png')).then(()=>sharp(p.join(__dirname,'modelo-uml-saber-pro.png')).resize(1800).toFile(p.join(__dirname,'modelo-uml-preview.png'))).then(()=>console.log('UML · 14 clases + users · 26 asociaciones · A3 300 dpi'));
