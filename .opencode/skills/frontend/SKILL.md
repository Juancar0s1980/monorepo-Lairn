---
name: frontend
description: Use when creating, editing, or reviewing any frontend code in Lairn_Frontend: páginas, componentes, servicios, rutas, navegación, hooks, formularios, tipos, estilos y consumo de APIs del frontend React de PseudoTutor. Documenta las convenciones reales verificadas en el código (React 19 + Vite + Tailwind v4 + Shadcn/UI sobre @base-ui, código en español, alias @/) y exige respetar la identidad visual institucional definida en .opencode/skills/institutional-ui/SKILL.md.
---

# Frontend — PseudoTutor (Lairn_Frontend)

Skill que documenta cómo se construye el frontend del monorepo Lairn/PseudoTutor.
Todo lo que se describe aquí está **verificado en el código existente** (`Lairn_Frontend/`):
stack, carpetas, convenciones, patrones y componentes reales. No inventar carpetas,
tecnologías ni convenciones que no estén acá.

Documentos de referencia (cargados automáticamente por el repo, volver a ellos ante dudas):
- `Lairn_Frontend/AGENTS.md` — convenciones, endpoints, errores y mejores prácticas.
- `Lairn_Frontend/.agents/skills/react-vite-best-practices/AGENTS.md` — reglas obligatorias de build/code splitting.
- `.opencode/skills/institutional-ui/SKILL.md` — **identidad visual institucional obligatoria** para toda interfaz.

Advertencia: `Lairn_Frontend/.opencode/rules.md` está desactualizado (habla de `src/paginas/`,
`src/utilidades/`, `src/servicios/`). No existen: el código real usa `src/pages/`, `src/utilities/`,
`src/services/`. Seguir siempre el código real, no ese rules.md.

## Cuándo usar esta Skill

- Al crear, editar, refactorizar o revisar código en `Lairn_Frontend/`.
- Al agregar páginas, componentes, rutas, servicios, hooks, tipos, formularios, estilos o consumo de APIs.
- Como regla de revisión: todo lo nuevo debe seguir estas convenciones y la identidad institucional.

## 1. Comandos y verificación

Ejecutar desde `Lairn_Frontend/`:

| Comando | Efecto |
|---------|--------|
| `npm run dev` | Vite dev server (puerto 5173) |
| `npm run build` | `tsc -b` + `vite build`. **Si TS falla, no se genera build.** |
| `npm run lint` | ESLint sobre `**/*.{ts,tsx}` |
| `npm run preview` | Previsualiza el build de producción |
| `npx shadcn@latest add <componente>` | Agrega componente Shadcn/UI |

No hay tests, CI ni pre-commit hooks. "Verificar" tras un cambio = `npm run lint` + `npm run build`.

## 2. Stack (verificado en package.json y archivos fuente)

- **React 19** + **TypeScript 6** (`erasableSyntaxOnly`, `verbatimModuleSyntax`, `noUnusedLocals/Parameters`, target ES2023).
- **Vite 8** con plugin React y plugin **Tailwind CSS v4** (`@tailwindcss/vite`).
- **Shadcn/UI** (estilo `base-nova`) sobre **`@base-ui/react`** — **NO es Radix**.
- **lucide-react** para iconos.
- **Axios** para HTTP (`src/services/api.ts`, instancia única).
- **React Router v7** (`BrowserRouter`).
- **react-hook-form + zod + `@hookform/resolvers/zod`** para formularios.
- **sonner** para notificaciones (toasts).
- **recharts** para gráficos; **`@uiw/react-codemirror`** para el editor de código.
- **clsx + tailwind-merge** (`cn()` en `src/lib/utils.ts`).
- Path alias `@/*` → `src/*` (`vite.config.ts` + `tsconfig.app.json`). **No usar `baseUrl`** (TS 6 lo deprecó y rompe el build).

## 3. Estructura de carpetas (real)

```
Lairn_Frontend/
├── src/
│   ├── app/
│   │   ├── enrutador.tsx          ← Enrutador, RutasPrivadas, selectores *PorRol, CargandoPagina
│   │   ├── layout.tsx             ← Layout autenticado (header con nav por rol, menú móvil, perfil)
│   │   └── componentes/sheet-perfil.tsx
│   ├── components/
│   │   ├── card-curso-docente.tsx / card-curso-estudiante.tsx
│   │   ├── card-examen.tsx, card-stat.tsx
│   │   ├── encabezado-pagina.tsx, encabezado-gradiente.tsx
│   │   ├── editor-codigo.tsx, mascota-robot.tsx, mode-toggle.tsx
│   │   ├── efectos/canvas-particulas.tsx
│   │   └── ui/                    ← componentes Shadcn (no editar a mano)
│   ├── context/contexto-auth/     ← ProveedorAuth (index.tsx), AuthContext (contexto.ts), useAuth (use-auth.ts)
│   ├── hooks/                     ← use-dashboard-docente.ts, use-dashboard-estudiante.ts,
│   │                                  use-examenes-curso.ts, use-panel-saber-pro.ts
│   ├── lib/utils.ts               ← cn()
│   ├── pages/                     ← agrupadas por feature (ver §6)
│   ├── services/api.ts            ← instancia Axios con interceptores (única)
│   ├── types/                     ← analitica.ts, auth.ts, campo-estudio.ts, examen.ts,
│   │                                  laboratorio.ts, redes.ts, saber-pro.ts, usuario.ts
│   ├── utilities/rutas-protegidas.tsx, utilities/token.ts
│   ├── index.css                  ← Tailwind v4, tokens de color, fuentes, animaciones
│   ├── App.tsx, main.tsx, vite-env.d.ts
│   └── ...
├── index.html, vite.config.ts, tsconfig*.json, eslint.config.js, components.json
├── .env (VITE_API_URL), .env.production
└── Dockerfile + nginx.conf (el build "hornea" VITE_API_URL=/api; nginx proxya /api/ y /media/ a web:8000)
```

Distingue `types/` (types), `utilities/` (helpers/rutas protegidas), `services/` (API),
`context/` (contextos React), `lib/` (cn()), `hooks/` (custom hooks de datos), `components/` (compartidos + ui + efectos).

## 4. Convenciones de nombres

| Elemento | Convención | Ejemplo |
|----------|------------|---------|
| Componentes | PascalCase | `PaginaLogin`, `CardExamen`, `RutaProtegida` |
| Funciones/hooks | camelCase | `iniciarSesion`, `useExamenesCurso` |
| Variables/constantes | camelCase | `estaAutenticado`, `intentosUsados` |
| Constantes globales | UPPER_SNAKE_CASE | `ROLES`, `UMBRAL_APROBACION` |
| Tipos/Interfaces | PascalCase | `Usuario`, `SesionExamen`, `DatosCrearCurso` |
| Archivos de página | kebab-case con prefijo `pagina-` | `pagina-login.tsx` |
| Tabs por rol | kebab-case con sufijo `-docente` / `-estudiante` / `-admin` | `tab-examenes-docente.tsx` |
| Cards compartidas | kebab-case con prefijo `card-` | `card-examen.tsx` |
| Modales | kebab-case con prefijo `modal-` | `modal-crear-curso.tsx` |
| Hooks | kebab-case con prefijo `use-` | `use-dashboard-docente.ts` |
| Helpers por feature | `utilidades.ts` en la raíz del feature | `pages/examenes/utilidades.ts` |

Nombrado de dominio en **español**: `pagina-{feature}-{rol}.tsx`, `tab-{feature}-{rol}.tsx`.

## 5. Idioma y comentarios

- Toda la UI (texto visible), nombres de archivos, variables, funciones y tipos en **español**.
- Todo archivo fuente `.ts`/`.tsx` inicia con comentario en español describiendo su propósito.
- Comentarios inline en lógica compleja explicando el **por qué**, no lo obvio. Se agregan automáticamente, sin pedir permiso.

## 6. Páginas (feature-based + lazy)

- Las páginas viven en `src/pages/<feature>/`. Cada página es **`export default function PaginaX()`**.
- **Code splitting obligatorio:** en `enrutador.tsx` cada página se importa con
  `const PaginaX = lazy(() => import('@/pages/...'))`. Nunca importes páginas estáticamente en el enrutador.
- Las rutas van envueltas en `<Suspense fallback={<CargandoPagina />}>` (`CargandoPagina` está definido en `enrutador.tsx`).
- Componentes pesados (charts, editor de código, modales complejos) también se lazy-loadean.
- Features con vistas por rol usan `pagina-{feature}-{rol}.tsx` (`-admin`, `-docente`, `-estudiante`).

Features actuales en `src/pages/`: `auth`, `dashboard`, `usuarios`, `examenes`, `cursos`, `analitica`,
`laboratorios`, `moderacion`, `redes`, `saber-pro`.

### Convención de tabs por rol

Componentes de pestaña con sufijo de rol en `pages/<feature>/componentes/`:
`tab-examenes-docente.tsx`, `tab-estudiantes-docente.tsx`, `tab-analitica-docente.tsx`,
`tab-examenes-estudiante.tsx`, `tab-resumen-estudiante.tsx`, `tab-intento-estudiante.tsx`, etc.
Los helpers compartidos del feature van en `<feature>/utilidades.ts` (ej. `dificultadConfig`,
`colorNota`, `colorAprobados`, `calcularAciertos`).

## 7. Rutas y navegación

- **React Router v7, `BrowserRouter`**, montado en `Enrutador` (`src/app/enrutador.tsx`) sobre `<ProveedorAuth>` + `<Toaster richColors position="top-right" />` (sonner).
- Rutas privadas: `<RutaProtegida rolesPermitidos={[...]}>` de `@/utilities/rutas-protegidas`
  (redirige a `/iniciar-sesion` sin auth, a `/` si el rol no está permitido).
- **No** crear dos `<Route>` con el mismo path. Para vistas por rol usar un selector `*PorRol`
  dentro de `enrutador.tsx` que lee `useAuth().rol` contra la constante `ROLES` y renderiza la página correcta.
- Roles exactos (case-sensitive, de `@/types/usuario`): `ROLES.ADMIN` = `'Administrador'`,
  `ROLES.DOCENTE` = `'Docente'`, `ROLES.ESTUDIANTE` = `'Estudiante'`. **No** hardcodear strings de rol.
- La navegación (header) se filtra por rol en `src/app/layout.tsx` (`rutasPorRol`).

Rutas existentes (verificadas en `enrutador.tsx`):

| Ruta | Roles |
|------|-------|
| `/iniciar-sesion` | Pública (`PaginaLogin`) |
| `/` | Todos (dashboard por rol) |
| `/usuarios`, `/examenes`, `/analitica`, `/moderacion`, `/redes` | `Administrador` |
| `/saber-pro` | `Docente`, `Estudiante` |
| `/mis-cursos` | `Docente`, `Estudiante` (selector por rol) |
| `/mis-cursos/:id/examenes` | `Docente`, `Estudiante` (selector por rol) |
| `/mis-cursos/:cursoId/examenes/:examenId/rendir` | `Estudiante` |
| `/mis-cursos/:cursoId/laboratorios/:laboratorioId` | `Docente`, `Estudiante` (selector por rol) |
| `/mis-cursos/:cursoId/campo-estudio/:temaId` | `Estudiante` |

### Checklist al agregar un nuevo feature con vistas por rol

1. Crear `pagina-{feature}-{rol}.tsx` en `src/pages/<feature>/`.
2. Crear selector `Pagina{Feature}PorRol` en `enrutador.tsx` (lee el rol de `useAuth()`).
3. Agregar `<Route>` con `<RutaProtegida rolesPermitidos={[...]}>` dentro del `<Suspense>` existente en `RutasPrivadas`.
4. Agregar las entradas al mapa `rutasPorRol` del `Layout` si el feature aparece en la navegación.

## 8. Manejo de estado

- **Por defecto:** estado local con `useState` en la página/componente. No hay Redux/Zustand.
- **Autenticación (único contexto global):** `ProveedorAuth` en `src/context/contexto-auth/`
  expone vía `useAuth()`: `usuario`, `estaAutenticado`, `estaCargando`, `rol`,
  `iniciarSesion`, `registrar`, `cerrarSesion`. El contexto está partido en
  `contexto.ts` (definición), `index.tsx` (proveedor) y `use-auth.ts` (hook) para respetar react-refresh.
- **Datos remotos:** custom hooks en `src/hooks/` (`use-{feature}-{rol}.ts`). Patrón establecido:
  - Un objeto `estadoInicial` fuera del hook con `cargando: true` y `error: null`.
  - Dentro de `useEffect`: `AbortController` + flag `let activo = true` (evita setState tras desmontar; StrictMode re-monta).
  - Llamadas en paralelo con `Promise.allSettled` y `signal`.
  - `setDatos(...)` con `cargando: false`.
  - Retornar `{ ...datos, cargando, error }`; las páginas manejan `cargando` y `error`.
- **Refs:** para valores que no deben perderse entre renders ni estar atados a `useState`.
  Ejemplo clave: el `sesion_id` del motor adaptativo se guarda en un `useRef` al iniciar
  (`pagina-rendir-examen.tsx`) porque el backend no siempre lo devuelve en `/responder/`.

## 9. Consumo de APIs

- **Instancia única:** `api` de `@/services/api`. Nunca crear instancias Axios nuevas.
- `VITE_API_URL` del `.env` como baseURL (fallback `http://localhost:8000/api`).
- **JWT en `localStorage`** con claves `access_token` y `refresh_token`. El interceptor de
  `api.ts` adjunta el Bearer, en 401 intenta refrescar (`/usuarios/token/actualizar/`),
  reintenta la petición y si el refresh falla redirige a `/iniciar-sesion`.
- Llamadas directas tipadas en componentes/hooks: `api.get<T>(...)` / `api.post<T>(...)`.
  Tipos de respuesta en `src/types/`. Los campos del backend son `snake_case` (se documentan tal cual en las interfaces).
- Endpoints principales ya usados: login/registro/logout/mis-datos, cursos, inscripciones,
  exámenes, estudiantes de curso, motor adaptativo (`/motor-adaptativo/iniciar/`,
  `/motor-adaptativo/{sesion_id}/responder/`), analítica, moderación, laboratorios, saber-pro.
  Detalle completo en `Lairn_Frontend/AGENTS.md` (§ Autenticación, Exámenes y Cursos, Motor Adaptativo).

### Manejo estándar de errores

El backend responde `{ "campo": ["mensaje", ...] }`. Patrón obligatorio:

```tsx
} catch (err: unknown) {
  const axiosErr = err as { response?: { data?: Record<string, string[]> } }
  const data = axiosErr.response?.data
  if (data) {
    const mensajes = Object.values(data).flat().join('. ')
    toast.error(mensajes)
  } else {
    toast.error('Mensaje genérico de error')
  }
}
```

- `Object.values(data).flat().join('. ')` une todos los mensajes; `toast.error` (sonner) los muestra.
- Cuando se trabaja con `AbortController`, descartar errores abortados: `if (controller.signal.aborted) return`.

## 10. Formularios

- **React Hook Form + Zod**, con `zodResolver`. El esquema se define aparte con mensajes en español y
  se infiere el tipo con `z.infer<typeof esquema>` (ej. `type DatosCrearCurso`).
- `useForm<Datos>` con `resolver`, `defaultValues`, `register`, `handleSubmit`, `reset`, `formState.errors`.
- Para controles complejos usar `Controller`/`useWatch` (ej. `Select`, `Switch` en formularios).
- Los errores de campo se pintan con `<p className="text-xs text-destructive">{errors.campo?.message}</p>`.
- Estado `enviando` con `Loader2` animado en el botón de submit y `disabled` en Cancelar/enviar.
- Formularios en modales: resetear al cerrar (`onOpenChange={(open) => !open && cerrar()}`).
- Referencia: `src/pages/cursos/componentes/modal-crear-curso.tsx`, `src/pages/examenes/componentes/modal-crear-examen.tsx`.

## 11. Componentes reutilizables (`src/components/`)

Reutilizar antes de duplicar. Verificados en código:

- **`EncabezadoPagina`** — eyebrow (microtexto uppercase) + título `font-heading` + subtítulo + slot `accion`.
  Props: `eyebrow`, `titulo`, `subtitulo?`, `accion?`. Es el encabezado estándar de las páginas principales.
- **`EncabezadoGradiente`** — header con gradiente `from-surface-alt to-secondary`, patrón de puntos,
  link de volver, badge y slot `acciones`. Props: `titulo`, `subtitulo?`, `volverA?`, `volverTexto?`,
  `badgeTexto?`, `acciones?`, `children?`.
- **`CardCursoDocente` / `CardCursoEstudiante`** — card de curso con gradiente por nombre, inicial,
  badge/código, stats y link a `/mis-cursos/:id/examenes`. Propped por rol (docente gestiona, estudiante ve su avance).
- **`CardExamen`** — card de examen con badge de dificultad, stats (preguntas/tiempo/intentos/fecha límite),
  última nota, botón contextual (Rendir/Reintentar/Intentos Agotados) y botón de reportar. Props: `id`,
  `cursoId`, `titulo`, `tema`, `dificultad`, `numPreguntas`, `tiempo`, `maxIntentos`, `fechaLimite?`,
  `ultimaNota?`, `intentosUsados?`.
- **`CardStat`** — tarjeta de métrica (título uppercase + valor grande + ícono rotulado).
  Props: `titulo`, `valor`, `icono`, `subtitulo?`, `variante?: 'accent' | 'primary' | 'destructivo' | 'exito'`.
- **`EditorCodigo`** — editor CodeMirror con tema light/dark automático. Props: `lenguaje` (de `@/types/laboratorio`),
  `valor`, `onChange`, `altura?`, `soloLectura?`. Usa `@uiw/react-codemirror` + `@codemirror/lang-*`.
- **`MascotaRobot`** — SVG propio de marca (mascota académica). Usa colores fijos a propósito.
  Props: `className?`. Ver uso en `pagina-login.tsx`.
- **`ModeToggle`** — toggle claro/oscuro. Usa clase `dark` en `<html>` + `localStorage('theme')`.
- **`CanvasParticulas`** (en `components/efectos/`) — fondo de partículas/constelación para branding IA/tech.
  Props opcionales (`cantidad`, `distanciaMaxima`, `color`, etc.). Usado en el login.

## 12. Componentes de UI (Shadcn — regla obligatoria)

- **Solo** usar componentes de `src/components/ui/`. No crear componentes de UI desde cero ni
  agregar dependencias externas de UI. Si falta uno: `npx shadcn@latest add <componente>`.
- Los componentes Shadcn usan **`@base-ui/react`, no Radix**. No existen props como
  `onPointerDownOutside` o `onEscapeKeyDown`; controlar el cierre con `onOpenChange` en el contenedor raíz
  (ej. `<Dialog open onOpenChange>`). `SheetTrigger` acepta prop `render`.
- Disponibles hoy en `src/components/ui/`: `badge`, `button` (+`button-variants`), `card`, `carousel`,
  `chart`, `dialog`, `dropdown-menu`, `input`, `label`, `radio-group`, `select`, `sheet`, `sonner`,
  `switch`, `table`, `tabs`, `textarea`, `tooltip`.
- Tablas: `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell` de `@/components/ui/table`.
- Paneles laterales: `Sheet`, `SheetContent`, `SheetHeader`, `SheetTitle`, `SheetDescription` (ver `layout.tsx`, `sheet-perfil.tsx`).
- Para mezclar clases con condicionales: `cn()` de `@/lib/utils`. Para iconos: `lucide-react`.

## 13. Tipos

- Interfaces PascalCase en `src/types/<dominio>.ts`, una por ámbito (auth, usuario, examen, analitica, laboratorio, campo-estudio, saber-pro, redes).
- Los nombres de campos reflejan la respuesta del backend en `snake_case` (ej. `num_preguntas`, `max_intentos`, `creado_en`).
- Constante `ROLES` (objeto `as const`) en `src/types/usuario.ts`.
- Reglas TS: `import type` para imports de solo tipos (`verbatimModuleSyntax`); sin `enum` ni
  `namespace` (`erasableSyntaxOnly`); preferir `const`, evitar `any` (usar `unknown`).

## 14. Estilos, tema y paleta

- Tailwind v4: la paleta se define con tokens en `src/index.css` vía `@theme inline`
  (`@import "tailwindcss"`, `tw-animate-css`, `shadcn/tailwind.css` y fuentes `@fontsource-*`).
- **Tokens de color disponibles** (usar siempre la clase de Tailwind, no hex sueltos):

| Token | Light | Dark | Uso |
|-------|-------|------|-----|
| `background` / `foreground` | `#FFFFFF` / `#14212E` | `#0F1526` / `#EAF0FB` | fondo / texto principal |
| `card` / `card-foreground` | `#FFFFFF` / `#14212E` | `#161E36` / `#EAF0FB` | cards y tablas |
| `popover` / `popover-foreground` | — | — | menús/flotantes |
| `primary` / `primary-foreground` | `#2B7CD3` (azul institucional) / `#FFFFFF` | `#8FBBEF` / `#0F1526` | acciones, enlaces, botones |
| `primary-hover` | `#1F63AE` | `#A6CEF2` | hover del primary |
| `secondary` / `secondary-foreground` | `#E3EFFB` / `#14212E` | `#1D2745` / `#EAF0FB` | superficies de apoyo, badges |
| `muted` / `muted-foreground` | `#F6F9FC` / `#5A6B7C` | `#1D2745` / `#8FA3C7` | fondos sutiles / texto de apoyo |
| `surface-alt` | `#EDF4FA` | `#1A2340` | gradientes alternos |
| `accent` / `accent-foreground` | `#4FC3D9` (cyan) / `#14212E` | `#F2C863` (ámbar) / `#0F1526` | destacados |
| `success` | `#3EA97B` | `#4FC08D` | éxito |
| `warning` | `#E0A33E` | `#F0B85A` | advertencia |
| `destructive` | `#C0303F` | `#E8828F` | errores / eliminar |
| `border` / `input` / `ring` | `#DCE7F0` / `#DCE7F0` / `#2B7CD3` | `#3C4C82` / `#3C4C82` / `#8FBBEF` | bordes, inputs, focus rings |
| `chart-1..5` | — | — | colores de recharts (usar `var(--chart-N)`) |
| `purple-1..5` | — | — | escala azul del proyecto (usar `var(--purple-N)`, ej. colimetría de intentos) |
| `sidebar-*` | — | — | tokens del sidebar/layout |

- **Fonts:** `font-sans` = Inter Variable (base), `font-heading` = Fraunces 600 (títulos serif),
  `font-accent` = Ysabeau Infant 500 (texto de marca). `font-heading` ya lleva el peso 600 seteado en
  `index.css`, no repetir `font-semibold`.
- **Dark mode:** clase `dark` en `<html>` + preferencia en `localStorage('theme')` (ver `mode-toggle.tsx`).
  Cada token tiene variante dark; los componentes deben ser consistentes en ambos temas.
- Radios derivados de `--radius` (`rounded-lg`/`rounded-xl`/`rounded-2xl`); sombras suaves (dirección de arte
  "académico luminoso"); animaciones `animate-float-mascota` y `animate-pulse-halo`; soporte `prefers-reduced-motion`.
- **No** usar colores arbitrarios (`bg-white`, `bg-gray-50`, `text-gray-700`) ni hex sueltos cuando exista un token.
  Excepciones consolidadas y verificadas en el código (no ampliarlas sin justificación):
  - Badges de dificultad y colores de nota usan `emerald/amber/red` con variante `dark:` (ver `card-examen.tsx`,
    `pages/examenes/utilidades.ts`).
  - El panel de branding del login usa colores fijos de marca a propósito (ver comentario en `pagina-login.tsx`)
    para no romperse en dark.

## 15. Identidad institucional (OBLIGATORIO)

Toda interfaz nueva o modificada debe respetar **`.opencode/skills/institutional-ui/SKILL.md`**:

1. La identidad institucional es obligatoria para cualquier elemento visual (botones, formularios, tablas,
   tarjetas, encabezados, estados, alertas, enlaces, iconos).
2. **No introducir colores arbitrarios si existe un token institucional adecuado.** Reutilizar siempre los
   tokens de `src/index.css` (§14) antes de inventar uno nuevo.
3. Respetar la jerarquía tipográfica (inter base, títulos con `font-heading`), tamaños y pesos; la jerarquía visual
   se logra con tamaño/peso, no solo con color.
4. Garantizar contraste AA y legibilidad (fondos suaves, sombras sutiles, texturas discretas).
5. Reutilizar los componentes existentes (§11 y §12) sin romper la identidad.
6. No introducir familias tipográficas nuevas ni estilos que contradigan los lineamientos institucionales.

Más contexto: la app implementa la identidad con la paleta "Campus claro" (azul institucional `#2B7CD3`
sobre blanco, contraste AA verificado) — esa es la materialización concreta de la marca dentro del código.

## 16. Patrones reutilizables

- **Helpers por feature** en `<feature>/utilidades.ts`: `dificultadConfig`, `colorNota`, `colorAprobados`,
  `chartConfig` (con `satisfies ChartConfig` y `var(--chart-N)`), `coloresIntentos` (`var(--purple-N)`),
  `calcularAciertos()`, `UMBRAL_APROBACION` (= 3.0). Reutilizarlos antes de duplicarlos.
- **Gráficos:** usar el componente `Chart` de `@/components/ui/chart` (recharts) con `ChartConfig`.
- **Tabs por rol:** `<Tabs defaultValue="...">` de `@/components/ui/tabs` que monta los `tab-*-{rol}.tsx` del feature.
- **Modales:** patrón `Dialog` con header decorado (`bg-primary/5 border-b`), icono + título en `DialogHeader`,
  formulario dentro, `DialogFooter` con Cancelar + Submit y `Loader2` mientras `enviando`. Al cerrar, resetear el form.
- **Estado vacío y loading:** las páginas muestran mensaje de error/estado vacío con tokens `muted-foreground`
  y spinners con `animate-spin border-primary border-t-transparent`.
- **Fondo de marca IA:** `CanvasParticulas` dentro de un contenedor con `position: relative; overflow: hidden`.

## 17. Quirks y notas importantes

- `npm run build` es `tsc -b && vite build`: cualquier error de TS impide el build.
- `verbatimModuleSyntax`: usar **`import type`** para imports de solo tipos.
- `erasableSyntaxOnly`: prohibido `enum`/`namespace`.
- **`@base-ui/react`, no Radix:** props Radix (`onPointerDownOutside`, `onEscapeKeyDown`) no existen;
  usar `onOpenChange` en el `Dialog`/`Sheet` raíz; `SheetTrigger` usa prop `render`.
- El frontend "hornea" `VITE_API_URL=/api` en build-time; nginx proxya a `web:8000`. Cambios de código en el
  frontend contra el contenedor requieren rebuild del servicio.
- Motor adaptativo: `sesion_id` en `useRef`; los campos de pregunta vienen al nivel raíz de `SesionExamen`
  (`pregunta`, `opciones`, `explicacion`, `pregunta_numero`, `total_preguntas`), no anidados.
- Variables de entorno: solo con prefijo `VITE_`, tipadas en `src/vite-env.d.ts`, nunca secrets (son visibles en el bundle).
- `manualChunks` de `vite.config.ts` (`vendor`, `charts`, `forms`, `router`) debe actualizarse al agregar
  dependencias pesadas (regla de react-vite-best-practices).

## 18. Checklist al agregar una página

1. Crear `src/pages/<feature>/pagina-{nombre}.tsx` con `export default function PaginaNombre()`.
2. Declarar `const PaginaNombre = lazy(() => import('@/pages/...'))` en `enrutador.tsx`.
3. Agregar `<Route>` dentro del `<Suspense>` existente en `RutasPrivadas`, con `RutaProtegida` y `rolesPermitidos`.
4. Si hay vistas por rol: además el selector `Pagina{Feature}PorRol`.
5. Lazy-loadear componentes pesados de la página.
6. Usar `EncabezadoPagina`/`EncabezadoGradiente`, componentes UI de Shadcn y tokens de §14; respetar institutional-ui.
7. Verificar `npm run lint` y `npm run build` (TS + chunks separados).