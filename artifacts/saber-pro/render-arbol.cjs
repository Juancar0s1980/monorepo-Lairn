const fs=require('fs'),p=require('path');
const sharp=require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1111-570-0_26.1111.570.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/sharp');
const colors={m:'#1F3A5F',b:'#2E6DA4',f:'#2E7D32',o:'#6B7280',n:'#334155'};
const lines=[
['n','monorepo-Lairn/'],
['b','├── backend_lairn/ — "Django 6 + DRF"'],
['m','│   ├── apps/saber_pro/ — "Módulo documentado"'],
['m','│   │   ├── models/ — "14 modelos de dominio"'],
['m','│   │   ├── serializers/ — "contratos de entrada/salida"'],
['m','│   │   ├── views/ — "una vista APIView por acción: vista_<accion>.py"'],
['m','│   │   ├── urls/ — "docente.py · estudiante.py · institucional.py"'],
['m','│   │   ├── services/ — "catalogo_saber_pro.py · simulacros.py ·'],
['m','│   │   │               presentaciones.py · comparaciones.py ·'],
['m','│   │   │               analitica.py · exportar_analitica.py ·'],
['m','│   │   │               agente_saber_pro.py · agente_analitica.py ·'],
['m','│   │   │               desbloqueos.py · codigos.py · inscripciones.py"'],
['m','│   │   ├── migrations/ — "0001 a 0013+"'],
['m','│   │   └── management/commands/seed_saber_pro.py'],
['b','│   ├── core/permissions/ — "EsDocente · EsEstudiante · EsLectorAnalitica"'],
['b','│   ├── backend_lairn/ — "settings.py · urls.py"'],
['b','│   ├── docs/ — "documentación técnica"'],
['b','│   └── requirements.txt'],
['f','├── Lairn_Frontend/ — "React 19 + Vite 8 + TypeScript 6"'],
['f','│   ├── src/pages/saber-pro/ — "10 páginas + componentes/"'],
['f','│   ├── src/hooks/use-*-saber-pro.ts'],
['f','│   ├── src/services/ — "cliente Axios"'],
['f','│   ├── src/app/enrutador.tsx — "rutas lazy + RutaProtegida por rol"'],
['f','│   ├── nginx.conf — "proxy /api/ y /media/"'],
['f','│   └── package.json'],
['o','├── microservicio_ml/ — "NO participa en Saber Pro"'],
['o','├── microservicio_ejecutor/ — "NO participa en Saber Pro"'],
['n','├── docker-compose.yml'],
['n','├── AGENTS.md'],
['n','└── README.md']
];
fs.writeFileSync(p.join(__dirname,'estructura-repositorio.txt'),lines.map(l=>l[1]).join('\n')+'\n');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const text=(x,y,s,size=33,color='#334155',weight=400)=>`<text x="${x}" y="${y}" font-family="Consolas, 'DejaVu Sans Mono', monospace" font-size="${size}" fill="${color}" font-weight="${weight}" xml:space="preserve">${esc(s)}</text>`;
const rowH=76,top=300;
let s=`<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" viewBox="0 0 2100 2970" role="img" aria-labelledby="title desc"><title id="title">Estructura del repositorio y del módulo</title><desc id="desc">Árbol vertical monoespaciado. Subárboles del módulo Saber Pro resaltados. Microservicios ML y ejecutor atenuados por estar fuera del alcance.</desc><rect width="2100" height="2970" fill="white"/>`;
s+=text(75,100,'Estructura del repositorio',52,'#0F172A',700)+text(75,165,'y del módulo Saber Pro',52,'#0F172A',700);
s+=`<rect x="65" y="${top+2*rowH-49}" width="1970" height="${12*rowH+18}" rx="12" fill="#EFF3F8" stroke="#CBD5E1" stroke-width="2"/>`;
s+=`<rect x="65" y="${top+19*rowH-49}" width="1970" height="${rowH}" rx="10" fill="#F0FDF4" stroke="#BBDFBF" stroke-width="2"/>`;
lines.forEach(([cat,line],i)=>s+=text(85,top+i*rowH,line,33,colors[cat],i===0||i===2||i===19?700:400));
s+=`<path d="M75 2620H2025" stroke="#CBD5E1" stroke-width="2"/>`+text(75,2690,'Leyenda',34,'#334155',700);
[[75,2760,'Módulo Saber Pro','m'],[1120,2760,'Backend','b'],[75,2830,'Frontend','f'],[1120,2830,'Fuera del alcance','o']].forEach(([x,y,label,k])=>{s+=`<rect x="${x}" y="${y-28}" width="26" height="26" fill="${colors[k]}"/>`+text(x+45,y,label,32,colors[k]);});
s+='</svg>';
fs.writeFileSync(p.join(__dirname,'estructura-repositorio.svg'),s);
sharp(Buffer.from(s),{density:72}).resize(2480,3508).withMetadata({density:300}).png().toFile(p.join(__dirname,'estructura-repositorio.png')).then(()=>sharp(p.join(__dirname,'estructura-repositorio.png')).resize(1100).toFile(p.join(__dirname,'estructura-repositorio-preview.png'))).then(()=>console.log('A4 vertical · 2480 × 3508 · 300 dpi'));
