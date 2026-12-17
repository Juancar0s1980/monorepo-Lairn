---
name: backend
description: Use when creating, editing, refactoring or reviewing any backend code in backend_lairn: modelos, serializers, views, URLs, endpoints, permisos, autenticación, servicios y lógica de negocio, integración con IA/ML/ejecutor, migraciones, seeds y configuración Django/DRF. Documenta las convenciones reales del backend de PseudoTutor Lairn (Django 6 + DRF + SimpleJWT + drf-spectacular, permisos por rol, código y nombres en español). Cuando un cambio implique interfaz/frontend relacionado, debe respetar además .opencode/skills/institutional-ui/SKILL.md.
---

# Backend — PseudoTutor Lairn (backend_lairn)

Skill que documenta cómo se construye el backend del monorepo Lairn/PseudoTutor.
Todo lo que se describe está **verificado en el código existente** (`backend_lairn/`):
framework, estructura, apps, modelos, serializers, views, URLs, permisos, servicios,
integración con IA/microservicios y configuración. No inventar tecnologías,
estructuras, endpoints, modelos ni convenciones que no estén acá.

Docs por feature en `backend_lairn/docs/` (`ARQUITECTURA.md`, `AUTENTICACION.md`,
`BASE_DE_DATOS.md`, `MOTOR_IA.md`, `VARIABLES_ENTORNO.md`, `GUIA_COMPLETA_ENDPOINTS.md`,
`MANEJO_ERRORES.md`, `CONTRIBUIR.md`, `ESTRUCTURA.md`, `SEGURIDAD.md`) — son la mejor
fuente de detalle por feature. Esta Skill resume las convenciones transversales.

> **Interfaz/frontend:** si un cambio toca UI, componentes o cualquier elemento visual
> (aunque nazca en el backend, ej. un campo que se muestra, un estado, un botón), debe
> respetar la identidad institucional definida en `.opencode/skills/institutional-ui/SKILL.md`.
> Reutilizar los tokens/componentes existentes; no introducir reglas visuales nuevas.

## Cuándo usar esta Skill

- Al crear, editar, refactorizar o revisar código en `backend_lairn/`.
- Al agregar o modificar apps, modelos, serializers, views, URLs, endpoints, permisos, servicios y seeds.
- Al trabajar con la integración IA (diseño de prompts) o con los microservicios `ml` y `ejecutor`.
- Como regla de revisión: lo nuevo debe seguir estos patrones y nombrar en español.

## 1. Framework y stack (verificado)

- **Django 6.0.4** (`requirements.txt`) sobre **Python 3.12** (`Dockerfile`), corriendo con
  `manage.py` y WSGI (`backend_lairn/wsgi.py`). Dev usa StatReloader (volumen montado).
- **Django REST Framework 3.17.1** — API por vistas clase `APIView`, no ViewSets.
- **djangorestframework-simplejwt 5.5.1** — autenticación JWT (con `token_blacklist`).
- **drf-spectacular 0.29.0** — schema OpenAPI 3 y Swagger/ReDoc en `/api/docs/`, `/api/redoc/`, `/api/schema/`.
- **django-cors-headers** — CORS a `http://localhost:5173` / `127.0.0.1:5173`.
- **python-decouple** — configuración desde variables de entorno (`.env`), con `config(...)`.
- **psycopg2-binary** — PostgreSQL 16 (contenedor `db` del compose raíz).
- **requests, openai** (SDK OpenAI compatible: openai/grok/groq), **google-generativeai** (imágenes),
  **resend** (email), sentry-sdk, etc. — integraciones opcionales activadas por entorno.

## 2. Estructura del proyecto

```
backend_lairn/
├── apps/                    ← aplicaciones del dominio (una carpeta por módulo)
│   ├── users/               ← usuario, rol, auth (login/registro/logout/mis-datos), admin usuarios
│   ├── examenes/            ← cursos, exámenes, inscripciones, objetivos (roles: admin/docente/estudiante)
│   ├── motor_adaptativo/    ← sesiones de examen, modelo de conocimiento, agente IA, cliente ML
│   ├── analitica/           ← resultados, avances, patrones, resúmenes (admin/docente/estudiante)
│   ├── moderacion/          ← reportes de contenido
│   ├── laboratorios/        ← laboratorios de práctica, preguntas, entregas, casos de test, ejecutor de código
│   ├── campo_estudio/       ← temas de estudio con IA (docente/estudiante)
│   └── saber_pro/           ← módulo Saber Pro (panel por rol; HU 17-23 en desarrollo)
├── backend_lairn/           ← paquete del proyecto: settings.py, urls.py, wsgi.py, asgi.py, ia_client.py
├── core/
│   ├── permissions/permisos_rol.py   ← EsAdministrador, EsDocente, EsEstudiante
│   └── utils/vista_media_con_rango.py ← sirve MEDIA con soporte Range (audio/video) en DEBUG
├── docs/                    ← documentación por feature (ver arriba)
├── manage.py, requirements.txt, Dockerfile, .env(.example), README.md
└── media/                   ← archivos subidos (persiste por volumen del compose)
```

### Estructura de una app

Cada app sigue el mismo molde (paquetes, no archivos planos):

```
apps/<app>/
├── apps.py                    ← AppConfig (name='apps.<app>', label='<app>')
├── urls.py                    ← O paquete urls/ separado por rol (examenes, laboratorios, campo_estudio, saber_pro)
├── models/                    ← un módulo por recurso + re-export en __init__.py
├── serializers/               ← un módulo serializador_<recurso>.py + re-export en __init__.py
├── views/
│   ├── vista_<accion>.py      ← una vista por archivo (apps simples: users, analitica, moderacion, motor_adaptativo)
│   ├── <recurso>/vista_*.py   ← agrupado por recurso (examenes: cursos/, examenes/, inscripciones/, objetivos/)
│   ├── <rol>/vista_*.py       ← agrupado por rol del consumidor (laboratorios: docente/, estudiante/)
│   └── __init__.py            ← re-exporta las vistas públicas
├── services/                  ← lógica de negocio (agente_*.py, cliente_*.py, calculadores) — ver §11
├── migrations/                ← migraciones por app (corren solas al arrancar web)
└── management/commands/       ← comandos seed (seed_roles, seed_usuarios) en users
```

## 3. Configuración (`backend_lairn/settings.py`)

- Todo desde entorno con `python-decouple`: `SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS`,
  `DB_NAME/DB_USER/DB_PASSWORD/DB_HOST/DB_PORT` (PostgreSQL), `OPENAI_API_KEY`,
  `XAI_API_KEY`, `GROQ_API_KEY`, `GEMINI_API_KEY` (imágenes), `HF_TOKEN` (imágenes HF),
  `AI_PROVIDER` (`openai|grok|groq`, default `openai`), `ML_SERVICE_URL`,
  `EJECUTOR_SERVICE_URL`. Ver `.env.example` y `docs/VARIABLES_ENTORNO.md`.
- `AUTH_USER_MODEL = 'users.User'` (usuario con `email` como `USERNAME_FIELD`, FK a `Role`).
- `REST_FRAMEWORK`: auth default `JWTAuthentication`, permiso default `IsAuthenticated`,
  schema class `drf_spectacular.openapi.AutoSchema`.
- `SIMPLE_JWT`: access 2 h, refresh 1 día, `ROTATE_REFRESH_TOKENS=True`,
  `BLACKLIST_AFTER_ROTATION=True`, HS256.
- `SPECTACULAR_SETTINGS`: título "Lairn API", `COMPONENT_SPLIT_REQUEST=True`,
  `SWAGGER_UI_SETTINGS.persistAuthorization=True`.
- `MEDIA_URL='/media/'`, `MEDIA_ROOT=BASE_DIR/'media'`.
- `INSTALLED_APPS`: dependencias (auth, contenttypes, corsheaders, rest_framework,
  rest_framework_simplejwt.token_blacklist, drf_spectacular) y luego `apps.<x>.apps.<X>Config`.

## 4. URLs y endpoints

### Nivel raíz (`backend_lairn/urls.py`)

```
api/usuarios/          → include('apps.users.urls')
api/analitica/         → include('apps.analitica.urls')
api/motor-adaptativo/  → include('apps.motor_adaptativo.urls')
api/examenes/          → include('apps.examenes.urls')
api/moderacion/        → include('apps.moderacion.urls')
api/laboratorios/      → include('apps.laboratorios.urls')
api/campo-estudio/     → include('apps.campo_estudio.urls')
api/saber-pro/         → include('apps.saber_pro.urls')
api/schema/ | api/docs/ | api/redoc/   → drf-spectacular (Swagger/ReDoc/JSON)
/media/                              → servir media (DEBUG) con soporte Range
```

### Dentro de cada app — dos patrones reales

1. **`urls.py` plano**: apps con pocos endpoints y/o sin división por rol
   (`users`, `analitica`, `motor_adaptativo`, `moderacion`). Cada `path` importa
   la vista desde su módulo y registra `name`.

2. **Paquete `urls/` + submódulos por rol**: apps con vistas distintas por rol
   (`examenes`, `laboratorios`, `campo_estudio`; `saber_pro` dejado como paquete para
   poder separarlo luego). El `__init__.py` incluye varios submódulos en la misma raíz `''`
   (`include('apps.examenes.urls.docente')`, `...estudiante`, `...administrador`) porque
   las rutas internas son disjuntas y los `name` únicos. Los archivos `docente.py` /
   `estudiante.py` / `administrador.py` solo definen el mapeo URL→vista; la autorización
   la impone cada vista con su `permission_classes`.

- Nombrado de rutas en español con guiones: `cursos/`, `cursos/<int:curso_id>/`,
  `examenes/<int:examen_id>/generar-practica/`, `cursos/<int:curso_id>/estudiantes/<int:estudiante_id>/`,
  `token/actualizar/` (TokenRefreshView de SimpleJWT).
- Colección/detalle REST: una entrada `cursos/` para POST/GET y `cursos/<id>/` para GET/PUT/PATCH/DELETE.
- Documento de referencia: `docs/GUIA_COMPLETA_ENDPOINTS.md`.

## 5. Permisos y autenticación

- **Autenticación:** JWT (SimpleJWT). Login devuelve `{access, refresh}`; el front las
  guarda en `localStorage`. Flujo completo en `docs/AUTENTICACION.md`.
- **Permiso default** global: `IsAuthenticated`. Las vistas públicas (ej. `VistaIniciarSesion`)
  declaran `permission_classes = [AllowAny]`.
- **Permisos por rol** en `core/permissions/permisos_rol.py`, basados en
  `request.user.role.name` (strings exactos `'Administrador' | 'Docente' | 'Estudiante'`):
  `EsAdministrador`, `EsDocente`, `EsEstudiante`. Se componen con `|` cuando aplica
  (ej. saber_pro: `permission_classes = [EsDocente | EsEstudiante]`).
- Roles case-sensitive; se siembran con `manage.py seed_roles`. El registro de un usuario
  nuevo le asigna `Role(name='Estudiante')` (ver `SerializadorRegistrar.create`).
- JWT con blacklist: `VistaCerrarSesion` hace `RefreshToken(token).blacklist()`.
- **Ownership / scope:** las vistas de un recurso propiedad del usuario hacen
  `Modelo.objects.get(id=..., docente=request.user)` (o `estudiante=request.user`). Si no
  existe o no pertenece → **404 `{'detalle': '...'}`** (no filtra existencia de recursos ajenos).
  Ejemplo documentado en `vista_detalle_curso.py`.

## 6. Views — patrón obligatorio

- **`APIView` + un verbo/método por archivo**, no funciones sueltas ni ViewSets.
  Nombres de clase `Vista<Accion>` (o `Vista<Accion><Recurso>`), nombre de archivo
  `vista_<accion>.py`.
- Archivos `views/<recurso>/vista_*.py` para apps grandes, `views/<rol>/vista_*.py` para
  división por rol. Re-exportar las vistas públicas en `views/__init__.py`.
- **Documentación OpenAPI obligatoria** con `@extend_schema` (vista de un verbo) o
  `@extend_schema_view` (colección con get/post/put/patch/delete). Usar `tags`, `summary`,
  `description`, `request=<Serializador>` (o `inline_serializer(...)` para respuestas
  ad-hoc), `responses` con `OpenApiResponse(description=...)`, `parameters=[
  OpenApiParameter('<id>_id', OpenApiTypes.INT, OpenApiParameter.PATH, ...)]` y
  `OpenApiExample` en `examples` para payloads de ejemplo.
- **Flujo de escritura estándar:**
  1. `serializador = SerializadorX(data=request.data)`
  2. `if serializador.is_valid(): serializador.save(docente=request.user); return Response(serializador.data, status=201)`
  3. si no: `return Response(serializador.errors, status=400)` (también existe la variante
     `is_valid(raise_exception=True)` en vistas de un solo verbo).
  4. Lectura por propiedad: `Modelo.objects.filter(docente=request.user)`.
  5. Registros acompañantes: `Modelo.objects.get_or_create(sesion=..., defaults={...})`.
- Cuerpos compuestos (flujo motor adaptativo) se arman como `dict` y se devuelven
  directo con `Response(...)`; helpers privados `_ajustar_*`, `_debe_*` en el mismo archivo.
- La lógica de negocio pesada (prompts IA, BKT, ejecutar código, nota combinada) NO vive
  en la vista: va en `services/`.

## 7. Serializers — patrón

- Archivo por recurso: `serializers/serializador_<recurso>.py`, clase `Serializador<Recurso>`
  y variantes por caso de uso (`SerializadorCrearCurso`, `SerializadorCursoEstudiante`...).
  Re-export en `serializers/__init__.py`.
- `ModelSerializer` con `Meta.model`, `fields` explícitos y `read_only_fields` para
  campos generados (`codigo`, `creado_en`, flags de sistema).
- `extra_kwargs = {'campo': {'label': 'Etiqueta en español'}}` para etiquetas de la API.
- Campos protegidos: `password = serializers.CharField(write_only=True, min_length=8)`.
- Campos derivados: `serializers.SerializerMethodField()` + `get_<campo>`.
- Lógica en `create()` para asignar FKs automáticos (ej. `role` en el registro).
- Serializadores puros sin modelo también existen (`django-rest-framework.Serializer`
  a secas) para documentar respuestas compuestas — ver `saber_pro/serializers/panel.py`.

## 8. Models — patrones

- Módulo por recurso en `models/` (`curso.py`, `examen.py`, `sesion_examen.py`...) +
  re-export en `__init__.py`.
- `Meta.db_table` explícito en español (`users`, `roles`, `cursos`, `examenes`,
  `objetivos_curso`, `sesiones_examen`...) y `ordering` cuando aplica.
- FKs a `settings.AUTH_USER_MODEL` con `related_name='...'`; `related_name` en plural.
- `on_delete` explícito (CASCADE para dependencias, SET_NULL para rol).
- `choices` como constantes a nivel de módulo (`DIFICULTAD_CHOICES`, `MODO_CHOICES`,
  `ESTADO_CHOICES`) para reusar desde serializers/vistas y que Django las exporte en
  migraciones/admin — sin strings mágicos. Formato `[(valor, 'Etiqueta español')]`.
- Campos JSON para datos semiestructurados (`pregunta_actual = models.JSONField(...)`,
  `conceptos` del `ModeloConocimiento`).
- `help_text` en español documentando el campo; docstrings en español en el modelo.
- `unique_together` para restricciones compuestas (estudiante+examen+intento).
- Modelos nuevos: `docker compose exec web python manage.py makemigrations <app>`.

## 9. Migraciones y seeds

- Migraciones por app en `migrations/`, auto-aplicadas al arrancar el contenedor `web`.
  Generarlas con `makemigrations <app>`; nombres descriptivos auto-generados.
- Comandos seed en `apps/users/management/commands/`:
  - `seed_roles` — crea `Administrador`, `Docente`, `Estudiante` (`get_or_create`).
  - `seed_usuarios` — cuentas seed: `admin@pseudotutor.com`/`Admin1234*`,
    `docente@pseudotutor.com`/`Docente1234*`, `estudiante@pseudotutor.com`/`Estudiante1234*`
    (contraseñas con mayúsculas y símbolo; los docs viejos que dicen `admin1234` están
    desactualizados — el ejemplo en `vista_iniciar_sesion.py` aún la muestra, no copiarla).

## 10. Manejo de errores

- **Validation:** `serializador.errors` → 400. Si no hay serializer, errores manuales
  `{'detalle': 'Mensaje en español.'}`.
- **No encontrado:** `except Modelo.DoesNotExist` → `{'detalle': '... no encontrado(a).'}` 404.
- **Tokens:** `TokenError` → `{'error': '...'}` 400 (cerrar sesión).
- **IA:** las funciones de `services/` validan la estructura de lo generado
  (`_validar_pregunta`, `json.loads`, reintentos) y lanzan `ValueError` con mensaje claro
  tras N intentos; la vista decide si convertirlo en error del endpoint. `response_format
  = {'type': 'json_object'}` para forzar JSON en los proveedores que lo soportan.
- **Microservicios:** `cliente_ejecutor` define `EjecutorNoDisponible(Exception)`; el `cliente_ml`
  degrada a heurístico sin romper el flujo (ver §11). Detalle en `docs/MANEJO_ERRORES.md`.
- Los errores de validación del backend llegan al front como
  `{"campo": ["mensaje", ...]}` — el front las aplana y muestra en `toast.error`.

## 11. Servicios y lógica de negocio (`apps/<app>/services/`)

La lógica compleja vive aquí, separada de las vistas:

- **`backend_lairn/ia_client.py`** — punto único para el cliente de IA generativa.
  `obtener_cliente_ia()` retorna `(cliente, modelo, kwarg_max_tokens)` según `AI_PROVIDER`.
  Los tres proveedores (openai/grok/groq) usan el SDK `openai` cambiando `base_url`/key/modelo;
  `kwarg_max_tokens` difiere (`max_completion_tokens` en OpenAI, `max_tokens` en Grok/Groq).
  Modelos actuales: `gpt-5.5`, `grok-4.5`, `openai/gpt-oss-120b`.
- **`agente_ia.py`** (motor_adaptativo) — genera preguntas, sugiere objetivos, valida JSON
  generado; `agente_*` similares en `laboratorios` (código, evaluador, problema visual,
  pronunciación, respuesta libre) y `campo_estudio/agente_estudio.py`.
- **`cliente_ml.py`** (motor_adaptativo) — POST `/predict` a `ML_SERVICE_URL` (BKT,
  Knowledge Tracing). **Resiliente:** timeout 3 s; si el ML no responde o el concepto no
  está en el vocabulario, cae a heurístico (tasa correctas/intentos) para no romper el examen.
- **`cliente_ejecutor.py`** (laboratorios) — POST `ejecutar/codigo` y `ejecutar/sql` a
  `EJECUTOR_SERVICE_URL`. **Sin respaldo:** si el ejecutor no está, lanza
  `EjecutorNoDisponible` para decírselo al estudiante (no simular resultados falsos).
  Timeouts con margen amplio para lenguajes compilados.
- Otros: `calculador_nota.py`, `verificador_casos.py` (laboratorios),
  `funcionalidades.py` (saber_pro), además de helpers privados `_*` dentro de las vistas.
- Los URLs internos de los microservicios (`http://ml:8001`, `http://ejecutor:8003`) los
  inyecta el docker-compose raíz; no cambiar sus default en el `.env` local.

## 12. Patrones de nombres (español)

| Elemento | Convención | Ejemplo real |
|----------|------------|--------------|
| Apps | snake_case plural / dominio | `examenes`, `laboratorios`, `motor_adaptativo` |
| Modelos | `CamelCase` singular | `Curso`, `Examen`, `SesionExamen` |
| Archivos de modelos | `<recurso>.py` | `curso.py`, `sesion_examen.py` |
| Serializers | `Serializador<Caso>` | `SerializadorCrearCurso`, `SerializadorCursoEstudiante` |
| Archivos de serializers | `serializador_<recurso>.py` | `serializador_curso.py` |
| Views | `Vista<Accion>` | `VistaCrearCurso`, `VistaIniciarSesion`, `VistaResponder` |
| Archivos de views | `vista_<accion>.py` | `vista_iniciar_sesion.py` |
| Servicios | módulos `agente_*`, `cliente_*`, `calculador_*` | `agente_ia.py`, `cliente_ml.py` |
| URLs por rol | `urls/`: `docente.py`, `estudiante.py`, `administrador.py` | `apps/examenes/urls/estudiante.py` |
| Rutas | kebab-case en español | `cursos/<int:curso_id>/estudiantes/` |
| Permisos | `Es<Rol>` | `EsAdministrador`, `EsDocente`, `EsEstudiante` |
| `db_table` | plural en español | `examenes`, `objetivos_curso`, `sesiones_examen` |
| Comentarios/docstrings | español, explican "qué" y "por qué" | — |
| Palabras en views | `request`/`peticion` (coexisten; preferir `request` en código nuevo) | — |

## 13. Convenciones para crear un endpoint nuevo

1. **Modelo** (si hace falta): archivo en `apps/<app>/models/`, re-export en `__init__.py`,
   `Meta.db_table`, `choices` como constantes, `related_name` y `on_delete`. Generar migración.
2. **Serializer**: `apps/<app>/serializers/serializador_<recurso>.py`, re-export en `__init__.py`,
   `read_only_fields`, `extra_kwargs` con labels, `create()` si hay FKs automáticos.
3. **Vista**: `apps/<app>/views/vista_<accion>.py` (o en la subcarpeta `<recurso>/`/`<rol>/`),
   clase `Vista<Accion>` heredando `APIView`, con `permission_classes` (rol con
   `core.permissions.permisos_rol`, o bien `AllowAny`/`IsAuthenticated`) y `@extend_schema`/
   `@extend_schema_view` completo. Re-export en `views/__init__.py`.
4. **URL**: en `urls.py` de la app, o en el submódulo del rol (`urls/docente.py`, etc.).
   Si la app no tiene paquete `urls/` y el feature ahora tiene vistas por rol, crear el
   paquete siguiendo el patrón de `examenes`.
5. **Verificación**: `docker compose build` (si cambió deps) → `docker compose ps` →
   probar con Swagger (`http://localhost:5173/api/docs/`) o curl el flujo real.
   Migraciones con `docker compose exec web python manage.py makemigrations <app>`,
   seeds con `seed_roles` + `seed_usuarios`.
6. **Documentación**: si el feature amerita, doc en `backend_lairn/docs/`.

### Convenciones para modificar funcionalidad existente

- Mantener el archivo/vista por recurso o rol: no fusionar vistas, no moverlas de carpeta
  sin actualizar los imports de `views/__init__.py` y las URLs.
- Un cambio de modelo casi siempre requiere filtro de ownership en la vista que lo expone
  (el patrón `get(id=..., docente=request.user)` → 404) y no romper el contrato de respuesta
  que ya consume el front (ver `src/types/` en el front y `AGENTS.md`).
- Si cambia la respuesta, actualizar también el `@extend_schema` (o `inline_serializer`)
  para que Swagger siga reflejando el contrato real.
- Para integraciones: no eliminar la resiliencia existente del `cliente_ml` (heurístico de
  respaldo) ni introducir respaldos falsos donde no los hay (`cliente_ejecutor`).
- Al tocar IA: respetar el patrón de `ia_client.py` (un solo punto de entrada, proveedor por
  `AI_PROVIDER`), `response_format=json_object`, validación del JSON generado y reintentos.

## 14. Acceso a base de datos

- Solo ORM de Django (querysets) contra PostgreSQL; sin SQL crudo en el backend.
- Patrones usados: `filter(docente=request.user)`, `get_or_create(...)`, `objects.create(...)`,
  `RelatedManager` vía `related_name`, `values_list(..., flat=True)`, `JSONField` para
  datos por pregunta/concepto, `unique_together`, `ordering` en `Meta`.
- La contenedora `db` es PostgreSQL 16; los nombres de las tablas los pone `Meta.db_table`.

## 15. Puesta en marcha y servicios relacionados

- `cp backend_lairn/.env.example backend_lairn/.env` → completar `SECRET_KEY` y la API key
  del proveedor IA; `docker compose up --build -d`; `seed_roles`; `seed_usuarios`.
- Migraciones automáticas al arrancar `web`. El backend recarga solo (volumen + StatReloader);
  `ml`, `ejecutor` y `frontend` requieren rebuild.
- Microservicios internos de compose: `web:8000`, `ml:8001`, `ejecutor:8003`, `db:5432`
  (host: puerto publicado entre paréntesis en el compose raíz, ej. `8002→8001`).
- Comandos y flujos completos: `backend_lairn/README.md` y `docs/COMANDOS.md`
  (¡cuidado: algunos docs muestran contraseñas seed desactualizadas en minúscula!).

## 16. Resumen de obligaciones

- Código, comentarios, nombres de dominio y mensajes de error **en español**.
- Toda vista documentada con drf-spectacular; toda API autenticada por default.
- Permisos por rol con `core.permissions`; ownership con filtros que devuelven 404.
- Lógica de negocio y prompts en `services/`, no en las vistas.
- Cambios de interfaz/frontend relacionados respetan `institutional-ui`.
- No inventar colores, estilos ni reglas visuales fuera de las definidas en el proyecto y en
  `.opencode/skills/institutional-ui/SKILL.md`.