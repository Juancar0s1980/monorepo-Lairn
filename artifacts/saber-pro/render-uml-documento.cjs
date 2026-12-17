const fs=require('fs'),p=require('path');
const sharp=require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1111-570-0_26.1111.570.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/sharp');
const vizModule=require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1111-570-0_26.1111.570.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/@viz-js/viz');
const src=fs.readFileSync(p.join(__dirname,'render-er.cjs'),'utf8');
const T=Function(src.slice(src.indexOf('const T='),src.indexOf('const groups='))+'return T;')();
const G=['Catálogo académico','Cursos e inscripciones','Banco de contenido','Configuración de simulacro','Presentación y desbloqueo','Fuera del módulo'];
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let d='digraph UML { graph [rankdir=TB,newrank=true,bgcolor="white",pad=0.25,nodesep=1.3,ranksep=2.1,splines=ortho,outputorder=edgesfirst,fontname="Arial",fontsize=25]; node [shape=plain,fontname="Arial",fontsize=21]; edge [dir=none,color="#64748B",penwidth=1.5,fontname="Arial",fontsize=17,labelfontsize=20,labeldistance=2.5];\n';
for(let g=0;g<6;g++){
d+=`subgraph cluster_${g} { label="${G[g]}"; labelloc=t; labeljust=l; color="#CBD5E1"; style=filled; fillcolor="${g===5?'#F1F5F9':g%2?'#F8FAFC':'#EFF6FF'}"; margin=22;\n`;
T.forEach(([name,group,fks,fields,notes],i)=>{if(group!==g)return;
let rows=['id {PK}',...fks.map(([fk,,nul,one])=>`${fk} {FK${one?', unique':''}}${nul?' [0..1]':''}`),...fields];
let label=`<TABLE BORDER="1" CELLBORDER="0" CELLSPACING="0" CELLPADDING="7" COLOR="#64748B" BGCOLOR="white"><TR><TD BGCOLOR="${g===5?'#E2E8F0':'#DBEAFE'}"><FONT POINT-SIZE="18">«${g===5?'external':'table'}»</FONT><BR/><FONT FACE="Consolas" POINT-SIZE="21"><B>${name}</B></FONT></TD></TR><HR/><TR><TD ALIGN="LEFT">${rows.map(s=>escape(s)).join('<BR ALIGN="LEFT"/>')}<BR ALIGN="LEFT"/></TD></TR>`;
if(notes.length)label+=`<HR/><TR><TD ALIGN="LEFT"><FONT POINT-SIZE="17" COLOR="#334155">${notes.map(n=>escape('{'+n+'}')).join('<BR ALIGN="LEFT"/>')}<BR ALIGN="LEFT"/></FONT></TD></TR>`;
label+='</TABLE>';d+=`n${i} [label=<${label}>];\n`;
});d+='}\n';}
d+='{rank=same; n0;n1;n2;n3;}\n{rank=same;n14;n4;n5;n6;}\n{rank=same;n7;n8;n9;}\n{rank=same;n10;n11;n12;n13;}\n';
d+='edge [style=invis,weight=100]; n0 -> n1 -> n2 -> n3; n14 -> n4 -> n5 -> n6; n7 -> n8 -> n9; n10 -> n11 -> n12 -> n13; n0 -> n4 -> n7 -> n10;\nedge [style=solid,weight=1];\n';
T.forEach(([name,,fks],i)=>fks.forEach(([fk,target,nul,one])=>{let c=target===15?'#94A3B8':'#475569';d+=`n${target-1} -> n${i} [constraint=false,taillabel="${nul?'0..1':'1'}",headlabel="${one?'0..1':'0..*'}",color="${c}",tooltip="${T[target-1][0]} — ${name}: ${fk}"];\n`;}));
d+='}';
fs.writeFileSync(p.join(__dirname,'modelo-uml-documento.dot'),d);
(async()=>{const viz=await vizModule.instance();let svg=viz.renderString(d,{format:'svg'});
// Los cruces llevan un puente: indican explícitamente que las asociaciones no se unen.
const segments=[];
svg.replace(/<g id="edge\d+" class="edge">[\s\S]*?<path[^>]*d="([^"]+)"/g,(all,path)=>{const pts=[...path.matchAll(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g)].map(m=>[+m[1],+m[2]]);for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];if(Math.hypot(a[0]-b[0],a[1]-b[1])>0.1)segments.push({a,b});}return all;});
let bridges='';const seen=new Set();
for(const a of segments){if(Math.abs(a.a[1]-a.b[1])>.1)continue;for(const b of segments){if(Math.abs(b.a[0]-b.b[0])>.1)continue;let x=b.a[0],y=a.a[1];if(x>Math.min(a.a[0],a.b[0])+7&&x<Math.max(a.a[0],a.b[0])-7&&y>Math.min(b.a[1],b.b[1])+7&&y<Math.max(b.a[1],b.b[1])-7){let key=x+','+y;if(seen.has(key))continue;seen.add(key);bridges+=`<path d="M${x-7},${y} Q${x},${y-13} ${x+7},${y}" fill="none" stroke="white" stroke-width="6"/><path d="M${x-7},${y} Q${x},${y-13} ${x+7},${y}" fill="none" stroke="#475569" stroke-width="1.5"/>`;}}}
svg=svg.replace(/(<g id="node\d+" class="node">)/,bridges+'$1');
const occupied=[];
svg=svg.replace(/(<text[^>]*x=")([\d.-]+)(" y=")([\d.-]+)("[^>]*>)(0\.\.\*|0\.\.1|1)(<\/text>)/g,(all,a,x,b,y,c,value,end)=>{let xx=+x,yy=+y,ww=value.length*11+6;let shift=0;while(occupied.some(q=>Math.abs(q.x-xx)<(q.w+ww)/2&&Math.abs(q.y-(yy+shift))<21))shift+=22;occupied.push({x:xx,y:yy+shift,w:ww});return a+x+b+(yy+shift)+c.replace('>',' style="paint-order:stroke;stroke:white;stroke-width:5;stroke-linejoin:round">')+value+end;});
let vb=svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);let w=vb[2],h=vb[3];console.log({w,h,bridges:seen.size});
// Encaja el diagrama vectorial en A3 horizontal con título y leyenda legibles.
let body=svg.slice(svg.indexOf('>',svg.indexOf('<svg'))+1,svg.lastIndexOf('</svg>'));
let scale=Math.min(4100/w,2510/h),x=(4200-w*scale)/2;
let out=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="420mm" height="297mm" viewBox="0 0 4200 2970"><title>Modelo de datos UML del módulo Saber Pro</title><rect width="4200" height="2970" fill="white"/><text x="55" y="80" font-family="Arial" font-size="43" font-weight="700" fill="#0F172A">Modelo de datos UML del módulo Saber Pro</text><text x="55" y="132" font-family="Arial" font-size="28" fill="#475569">14 clases persistentes y users externo · asociaciones directas y multiplicidades UML</text><g transform="translate(${x} 180) scale(${scale})">${body}</g><g font-family="Arial" font-size="27" fill="#334155"><text x="55" y="2770">1 = exactamente uno · 0..1 = cero o uno · 0..* = cero o muchos · {PK} = clave primaria · {FK} = clave foránea</text><text x="55" y="2825">Los puentes en los cruces indican líneas independientes: no son uniones. Cada clase aparece una sola vez.</text><text x="55" y="2880">Respuesta OneToOne: 0..1 hasta responder; única y sin reescritura. Desbloqueo: solo una solicitud pendiente por presentación.</text><text x="55" y="2935">N:M estudiante–curso resuelta por inscripciones. «table» y «external» son estereotipos del modelo de persistencia.</text></g></svg>`;
fs.writeFileSync(p.join(__dirname,'modelo-uml-documento.svg'),out);
await sharp(Buffer.from(out),{density:72}).resize(4961,3508).withMetadata({density:300}).png().toFile(p.join(__dirname,'modelo-uml-documento.png'));
await sharp(p.join(__dirname,'modelo-uml-documento.png')).resize(2000).toFile(p.join(__dirname,'modelo-uml-documento-preview.png'));
})();

