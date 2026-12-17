---
name: saber-pro
description: Use when working on the Saber Pro module of PseudoTutor Lairn: historias de usuario (HU-16 a HU-24), simulacros, generación de contenido con IA, preguntas, competencias, afirmaciones, evidencias, estructuras de áreas (Razonamiento Cuantitativo, Lectura Crítica, Competencias Ciudadanas, Comunicación Escrita, Inglés), antifraude, ranking y analítica de resultados. Define QUÉ debe hacer funcional y académicamente el módulo Saber Pro; no sustituye las convenciones técnicas de backend/frontend ni la identidad visual institucional.
---

# Saber Pro — PseudoTutor Lairn

Skill que documenta el conocimiento funcional y académico del módulo Saber Pro que se
desarrolla dentro de Lairn.

**Fuente de verdad:** la información de este documento es la fuente de verdad del módulo.
- No inventar requisitos, competencias, afirmaciones, evidencias, distribuciones ni
  estructuras que no estén especificadas aquí.
- No sustituir esta información por conocimiento general del ICFES.
- Si posteriormente se proporciona documentación oficial adicional, puede complementar
  esta Skill, pero debe distinguirse claramente de la información ya definida.
- Mantener la terminología proporcionada.
- Si existe información incompleta o ambigua, indicarla como **pendiente** en lugar de
  asumirla.

## Cuando usar esta Skill

- Al trabajar en cualquier historia de usuario del módulo Saber Pro (HU-16 a HU-24).
- Al definir comportamiento funcional: simulacros, generación/gestión de contenido,
  presentación, antifraude, ranking y analítica.
- Al generar (o diseñar la generación de) preguntas o material de preparación Saber Pro.
- Al revisar que la estructura académica por área se respete y no se mezclen estructuras.

## 1. Historias de usuario

### Épica HU-16 — Módulo Saber Pro en Pantalla Principal

#### HU-16.1 – Ítem "Saber Pro" Visible en Menú Principal según Rol

Como Estudiante o Docente,
quiero ver una entrada "Saber Pro" en el menú principal según mi rol,
para acceder a las funcionalidades de preparación sin depender de un curso académico regular.

**Criterios de Aceptación:**
- Dado que inicio sesión como estudiante o docente, cuando accedo al menú principal,
  entonces el sistema muestra el ítem "Saber Pro" con las funcionalidades
  correspondientes a mi rol.

**Prioridad:** Must Have

#### HU-16.2 – Acceso al Panel Saber Pro sin Depender de un Curso Académico Regular

Como Estudiante o Docente,
quiero ingresar al panel general del módulo Saber Pro sin necesidad de estar inscrito en una asignatura o programa académico específico,
para prepararme o preparar a mis estudiantes de forma independiente al plan de estudios.

**Criterios de Aceptación:**
- Dado que no estoy matriculado en una asignatura relacionada, cuando accedo al
  módulo Saber Pro, entonces el sistema me permite ingresar al panel general del
  módulo según mi rol.

**Prioridad:** Should Have

#### HU-16.3 – Estado Vacío con Invitación a Crear o Unirse a un Curso Saber Pro

Como Estudiante o Docente,
quiero ver un mensaje y una acción clara para crear un curso (docente) o unirme mediante código (estudiante) cuando aún no tengo ningún curso Saber Pro,
para saber cómo empezar a usar el módulo.

**Criterios de Aceptación:**
- Dado que soy docente y no he creado ningún curso Saber Pro, cuando accedo al
  módulo, entonces el sistema muestra un estado vacío con la opción "Crear curso".
- Dado que soy estudiante y no pertenezco a ningún curso Saber Pro, cuando accedo al
  módulo, entonces el sistema muestra un estado vacío con la opción "Unirme con
  código".

**Prioridad:** Should Have

### Épica HU-17 — Creación y Gestión de Cursos Saber Pro por el Docente

#### HU-17.1 – Crear Curso Saber Pro

Como Docente Preparador,
quiero crear un curso Saber Pro indicando el área o módulo que voy a preparar (ej. Inglés, Comunicación Escrita, Razonamiento Cuantitativo), el nombre del curso y una breve descripción,
para habilitar un espacio de preparación propio al que puedan unirse mis estudiantes.

**Criterios de Aceptación:**
- Dado que accedo al módulo Saber Pro como docente, cuando registro el área, el
  nombre y la descripción del curso y presiono "Guardar", entonces el sistema crea el
  curso y lo muestra en mi listado de cursos Saber Pro.
- Dado que intento crear un curso sin seleccionar un área de Saber Pro, entonces el
  sistema no permite guardar el registro.
- Dado que estoy diligenciando el formulario de creación del curso, entonces este no
  solicita ni permite ingresar manualmente ningún código de acceso: el docente solo
  define área, nombre y descripción.

**Prioridad:** Must Have

#### HU-17.2 – Asignación Automática de Código de Acceso al Curso

Como Sistema,
quiero asignar automáticamente un código único de acceso a cada curso Saber Pro en el momento en que el docente lo crea, sin que el docente lo digite ni lo defina,
para que el docente pueda compartirlo con sus estudiantes para que se unan al curso.

**Criterios de Aceptación:**
- Dado que un docente guarda un nuevo curso Saber Pro, cuando el sistema lo registra,
  entonces genera y asigna automáticamente un código alfanumérico único, sin
  intervención ni digitación del docente.
- Dado que el código generado coincide con uno ya existente en otro curso, cuando el
  sistema lo detecta internamente, entonces genera otro código distinto antes de
  asignarlo, de forma transparente para el docente.
- Dado que el código es asignado por el sistema, entonces no existe la posibilidad de
  que el docente provoque un error de "código duplicado": esa validación es interna y
  automática, no una acción manual del usuario.

**Prioridad:** Must Have

#### HU-17.3 – Consultar y Regenerar Código de Acceso del Curso

Como Docente Preparador,
quiero consultar el código de acceso vigente de mi curso, asignado por el sistema, y solicitar su regeneración cuando lo necesite,
para controlar quién puede unirse al curso en cada momento.

**Criterios de Aceptación:**
- Dado que tengo un curso creado, cuando consulto su detalle, entonces el sistema
  muestra el código de acceso vigente (asignado automáticamente) para compartir.
- Dado que solicito regenerar el código, cuando confirmo la acción, entonces el sistema
  invalida el código anterior y asigna uno nuevo generado automáticamente, sin que el
  docente lo escriba; esto impide que nuevos estudiantes se unan con el código antiguo.

**Prioridad:** Should Have

#### HU-17.4 – Editar Datos del Curso Saber Pro

Como Docente Preparador,
quiero editar el nombre, la descripción o el área de un curso Saber Pro existente,
para mantener actualizada la información del curso.

**Criterios de Aceptación:**
- Dado que selecciono un curso existente, cuando modifico sus datos y guardo,
  entonces el sistema actualiza el registro sin afectar los simulacros ya creados en él.

**Prioridad:** Could Have

#### HU-17.5 – Consultar Listado de Estudiantes Inscritos en el Curso

Como Docente Preparador,
quiero consultar el listado de estudiantes que se han unido a mi curso Saber Pro mediante el código,
para verificar la participación y gestionar mi curso de preparación.

**Criterios de Aceptación:**
- Dado que tengo estudiantes inscritos, cuando accedo al detalle del curso, entonces el
  sistema muestra el listado de estudiantes con su fecha de ingreso.

**Prioridad:** Should Have

#### HU-17.6 – Desactivar o Eliminar Curso Saber Pro

Como Docente Preparador,
quiero desactivar o eliminar un curso Saber Pro que ya no voy a utilizar,
para mantener organizado mi listado de cursos.

**Criterios de Aceptación:**
- Dado que tengo un curso sin simulacros activos ni historial de resultados, cuando lo
  elimino, entonces el sistema lo remueve del listado y revoca el acceso a los
  estudiantes inscritos.
- Dado que el curso tiene simulacros con historial de resultados, cuando intento
  eliminarlo, entonces el sistema solo permite desactivarlo, conservando el historial
  existente.

**Prioridad:** Could Have

### Épica HU-18 — Inscripción de Estudiantes a un Curso Saber Pro mediante Código

#### HU-18.1 – Ingreso de Código para Unirse a un Curso Saber Pro

Como Estudiante,
quiero ingresar el código proporcionado por mi docente para unirme a un curso Saber Pro,
para acceder a sus simulacros y contenido de preparación.

**Criterios de Aceptación:**
- Dado que tengo un código de acceso válido, cuando lo ingreso en la opción "Unirme a
  un curso" y confirmo, entonces el sistema me inscribe en el curso correspondiente y lo
  agrega a mi listado.

**Prioridad:** Must Have

#### HU-18.2 – Validación de Código Inválido o Expirado

Como Estudiante,
quiero recibir un mensaje claro cuando el código ingresado es inválido, fue regenerado o ya no existe,
para saber que debo solicitar un código vigente a mi docente.

**Criterios de Aceptación:**
- Dado que ingreso un código inexistente, expirado o ya regenerado, cuando el sistema
  lo valida, entonces muestra un mensaje de error y no me inscribe en ningún curso.

**Prioridad:** Should Have

#### HU-18.3 – Confirmación de Inscripción y Visualización del Curso

Como Estudiante,
quiero recibir una confirmación al unirme exitosamente a un curso Saber Pro y verlo reflejado en mi panel,
para comenzar a usar sus simulacros y contenido de preparación.

**Criterios de Aceptación:**
- Dado que me uní exitosamente a un curso, cuando accedo a mi panel de Saber Pro,
  entonces el curso aparece listado entre mis cursos de preparación disponibles.

**Prioridad:** Must Have

#### HU-18.4 – Restricción de Inscripción Duplicada al Mismo Curso

Como Sistema,
quiero impedir que un estudiante se inscriba dos veces al mismo curso Saber Pro,
para mantener la integridad de los datos de inscripción.

**Criterios de Aceptación:**
- Dado que el estudiante ya está inscrito en el curso, cuando intenta ingresar el mismo
  código nuevamente, entonces el sistema le informa que ya pertenece al curso y no
  genera un registro duplicado.

**Prioridad:** Could Have

### Épica HU-19 — Creación y Gestión de Simulacros dentro de un Curso Saber Pro

#### HU-19.1 – Creación de Simulacro dentro de un Curso Saber Pro

Como Docente Preparador,
quiero crear un simulacro dentro de mi curso Saber Pro, heredando automáticamente el área definida en el curso, y definir el número de preguntas (predeterminado 40) y el tiempo límite,
para evaluar la preparación de los estudiantes inscritos en mi curso.

**Criterios de Aceptación:**
- Dado que tengo un curso Saber Pro creado, cuando creo un simulacro dentro de él
  indicando número de preguntas y tiempo límite, entonces el sistema lo asocia
  automáticamente al área definida en el curso y aplica 40 preguntas por defecto si no se
  modifica.

**Prioridad:** Must Have

#### HU-19.2 – Definición de Competencias/Afirmaciones a Cubrir en el Simulacro

Como Docente Preparador,
quiero definir las competencias y/o afirmaciones que debe cubrir un simulacro de mi curso,
para orientar la selección automática de preguntas.

**Criterios de Aceptación:**
- Dado que estoy configurando un simulacro de mi curso, cuando selecciono las
  competencias/afirmaciones a evaluar, entonces el sistema las asocia a la configuración
  del simulacro.

**Prioridad:** Must Have

#### HU-19.3 – Selección Automática y Aleatoria de Preguntas Aprobadas

Como Sistema,
quiero seleccionar automáticamente y de forma aleatoria las preguntas aprobadas del banco correspondiente al área del curso y a la distribución definida,
para que el docente no deba seleccionarlas manualmente.

**Criterios de Aceptación:**
- Dado que el docente definió la distribución del simulacro, cuando el simulacro se
  genera, entonces el sistema selecciona aleatoriamente las preguntas del banco
  aprobado del área del curso, sin intervención manual.

**Prioridad:** Must Have

#### HU-19.4 – Edición y Eliminación de Simulacro

Como Docente Preparador,
quiero editar o eliminar un simulacro que he creado dentro de mi curso,
para ajustar su configuración o descontinuarlo.

**Criterios de Aceptación:**
- Dado que tengo un simulacro creado sin presentaciones activas, cuando lo edito o
  elimino, entonces el sistema aplica el cambio correspondiente.

**Prioridad:** Should Have

#### HU-19.5 – Disponibilidad Automática del Simulacro para los Estudiantes Inscritos

Como Sistema,
quiero habilitar el simulacro únicamente para los estudiantes que se unieron al curso mediante el código de acceso,
para restringir el acceso al simulacro a quienes pertenecen al curso.

**Criterios de Aceptación:**
- Dado que un simulacro fue creado y activado dentro de un curso, cuando un
  estudiante inscrito en ese curso ingresa a Saber Pro, entonces el simulacro aparece
  disponible en su listado.
- Dado que un estudiante no pertenece al curso, cuando consulta Saber Pro, entonces
  no visualiza los simulacros de ese curso.

**Prioridad:** Must Have

### Épica HU-20 — Generación y Gestión de Contenido Saber Pro mediante IA

#### HU-20.1 – Generación de Preguntas de Selección Múltiple por IA (Saber Pro)

Como Docente Preparador,
quiero generar preguntas de selección múltiple con cuatro opciones y única respuesta correcta mediante IA para el área de mi curso, seleccionando competencia, afirmación y evidencia,
para disponer de contenido de preparación para mi curso.

**Criterios de Aceptación:**
- Dado que selecciono los criterios de evaluación (competencia, afirmación, evidencia)
  del área de mi curso, cuando solicito la generación, entonces la IA entrega preguntas
  con cuatro opciones y una única respuesta correcta, asociadas a dichos criterios.

**Prioridad:** Must Have

#### HU-20.2 – Generación de Consignas para Comunicación Escrita por IA

Como Docente Preparador,
quiero que la IA apoye la generación de situaciones, temas o consignas para ejercicios de producción escrita en mi curso,
para disponer de contenido para el área de Comunicación Escrita.

**Criterios de Aceptación:**
- Dado que mi curso está configurado en el área de Comunicación Escrita, cuando
  solicito contenido a la IA, entonces el sistema entrega una propuesta de consigna o
  tema de escritura.

**Prioridad:** Should Have

#### HU-20.3 – Revisión, Edición, Aprobación o Descarte de Contenido Generado

Como Docente Preparador,
quiero revisar, editar, aprobar o descartar el contenido generado por IA antes de incorporarlo al banco de mi curso,
para garantizar su calidad.

**Criterios de Aceptación:**
- Dado que existe contenido generado pendiente, cuando lo reviso y apruebo, entonces
  el sistema lo almacena en el banco de preguntas del área de mi curso Saber Pro.
- Dado que descarto el contenido generado, entonces este no queda disponible para
  uso posterior.

**Prioridad:** Must Have

#### HU-20.4 – Restricción de Uso a Contenido Aprobado en Simulacros

Como Sistema,
quiero garantizar que solo el contenido aprobado por el docente pueda utilizarse en los simulacros de su curso,
para asegurar la calidad del contenido presentado a los estudiantes.

**Criterios de Aceptación:**
- Dado que una pregunta no ha sido aprobada, cuando el sistema ensambla un
  simulacro del curso, entonces dicha pregunta no es considerada.

**Prioridad:** Must Have

### Épica HU-21 — Presentación de Simulacro Saber Pro

#### HU-21.1 – Visualización e Inicio de Simulacro Disponible

Como Estudiante,
quiero visualizar e iniciar un simulacro disponible en los cursos Saber Pro a los que me he unido mediante código,
para comenzar mi evaluación de práctica.

**Criterios de Aceptación:**
- Dado que tengo simulacros disponibles en mis cursos Saber Pro, cuando selecciono
  uno e inicio, entonces el sistema presenta la primera pregunta y activa el temporizador.

**Prioridad:** Must Have

#### HU-21.2 – Navegación Secuencial sin Retroceso entre Preguntas

Como Estudiante,
quiero avanzar entre las preguntas del simulacro sin poder regresar a las anteriores,
para cumplir con las condiciones del examen.

**Criterios de Aceptación:**
- Dado que avancé a la siguiente pregunta, cuando intento regresar, entonces el sistema
  no permite volver a la pregunta anterior.

**Prioridad:** Must Have

#### HU-21.3 – Visualización de Tiempo Restante y Finalización Manual

Como Estudiante,
quiero ver el tiempo restante del simulacro y poder finalizarlo antes de que se agote,
para gestionar mi propio ritmo de presentación.

**Criterios de Aceptación:**
- Dado que estoy presentando el simulacro, cuando consulto la pantalla, entonces veo el
  tiempo restante actualizado; si selecciono "Finalizar", el sistema guarda mis respuestas
  de inmediato.

**Prioridad:** Must Have

#### HU-21.4 – Cálculo y Envío Automático al Agotar el Tiempo

Como Estudiante,
quiero que el sistema calcule mi resultado y envíe automáticamente el simulacro si se agota el tiempo,
para no perder mi progreso.

**Criterios de Aceptación:**
- Dado que el tiempo límite se agota, cuando aún no he finalizado manualmente,
  entonces el sistema envía automáticamente las respuestas registradas y calcula el
  resultado.

**Prioridad:** Must Have

### Épica HU-22 — Antifraude en el Simulacro Saber Pro

#### HU-22.1 – Bloqueo de Copiar/Pegar durante el Simulacro

Como Estudiante,
quiero que el sistema impida copiar o pegar contenido dentro de la pantalla del simulacro,
para garantizar condiciones controladas de presentación.

**Criterios de Aceptación:**
- Dado que estoy presentando el simulacro, cuando intento copiar o pegar texto,
  entonces el sistema bloquea la acción.

**Prioridad:** Must Have

#### HU-22.2 – Bloqueo de Cambio de Pestaña o Minimización durante el Simulacro

Como Estudiante,
quiero que el sistema impida cambiar de pestaña, abrir otra ventana o minimizar la ventana del simulacro mientras lo estoy presentando,
para garantizar condiciones controladas de presentación.

**Criterios de Aceptación:**
- Dado que estoy presentando el simulacro, cuando intento cambiar de pestaña, abrir
  otra ventana o minimizar, entonces el sistema bloquea la acción y me mantiene en la
  pantalla del simulacro.
- Dado que el sistema bloquea el cambio de pestaña, entonces no se genera ni
  almacena ningún registro o log de intentos: la restricción es únicamente preventiva.

**Prioridad:** Must Have

#### HU-22.3 – Aleatorización de Preguntas y Opciones de Respuesta

Como Sistema,
quiero aleatorizar el orden de las preguntas y de las opciones de respuesta para cada estudiante,
para reducir el riesgo de fraude.

**Criterios de Aceptación:**
- Dado que dos estudiantes presentan el mismo simulacro, cuando el sistema genera
  sus intentos, entonces el orden de preguntas y opciones difiere entre ambos.

**Prioridad:** Should Have

#### HU-22.4 – Restricción de Asistencia de IA durante el Simulacro

Como Sistema,
quiero garantizar que no se proporcione asistencia ni retroalimentación de IA durante la presentación del simulacro,
para preservar la validez de la evaluación.

**Criterios de Aceptación:**
- Dado que un estudiante está presentando un simulacro, cuando responde una
  pregunta, entonces el sistema no ofrece retroalimentación ni asistencia de IA hasta
  finalizar.

**Prioridad:** Must Have

### Épica HU-23 — Comparación de Desempeño en Saber Pro

**Nota del equipo:** Para el estudiante, la comparación se muestra siempre como un percentil o
porcentaje (ej. "superaste al 72% del curso"), nunca como una lista con nombres o
posiciones de otros estudiantes, para evitar comparaciones directas que puedan afectarlo
emocionalmente. El listado nominal para el docente fue retirado del módulo: el detalle
individual y agregado de su grupo se consulta en la analítica del curso (HU-24.1/24.2).

#### HU-23.1 – Consulta de Percentil de Desempeño (Estudiante)

Como Estudiante,
quiero consultar mi percentil de desempeño en un área o simulacro de Saber Pro, expresado como el porcentaje de estudiantes de mi curso a los que supero,
para conocer mi nivel de preparación sin ver nombres, posiciones ni resultados de otros estudiantes.

**Criterios de Aceptación:**
- Dado que presenté al menos un simulacro, cuando consulto mi desempeño, entonces
  el sistema muestra un mensaje del tipo "Superaste al 72% de los estudiantes de tu
  curso en esta área", sin listar nombres ni posiciones de otros estudiantes.
- Dado que consulto mi desempeño en Saber Pro, entonces el sistema no expone en
  ningún momento identificadores, nombres, fotos ni resultados individuales de otros
  estudiantes.

**Prioridad:** Should Have

#### HU-23.2 – Consulta de Ranking Nominal de Estudiantes por Docente (Retirada del módulo)

**Estado:** Retirada. La vista nominal de ranking se eliminó del panel y de la navegación
del docente: la analítica del curso (HU-24.1/24.2) ya le entrega el detalle individual y
agregado de su grupo, por lo que el ranking se volvió redundante. El cálculo nominal
sigue implementado en el backend pero no se expone en la interfaz; si en el futuro se
requiere reactivarlo, debe definirse antes de implementarlo.

**Criterios de Aceptación originales (históricos):**
- Dado que mis estudiantes han presentado simulacros de mi curso, cuando consulto el
  ranking, entonces el sistema muestra su posición, nombre y puntaje.
- Dado que este listado nominal contiene datos de estudiantes específicos, entonces
  solo es visible para el docente del curso, nunca para los estudiantes.

**Prioridad:** Retirada (originalmente Should Have)

#### HU-23.3 – Filtrado de la Comparación de Desempeño por Curso o Simulacro Presentado

Como Estudiante,
quiero filtrar mi percentil por curso de preparación o por un simulacro específico que yo haya presentado,
para obtener comparativos más precisos sobre resultados que realmente tengo.

**Criterios de Aceptación:**
- Dado que consulto mi desempeño, cuando abro el filtro de cursos, entonces el sistema
  solo me ofrece los cursos inscritos donde tengo al menos un intento finalizado y
  calificado.
- Dado que elijo un curso, cuando abro el filtro de simulacros, entonces el sistema solo
  me ofrece los simulacros de ese curso que yo presenté y que ya cuentan para la
  comparación: nunca se ofrece un simulacro sin resultados propios.
- Dado que comparo "todo el curso", entonces el cálculo promedia el mejor intento de cada
  simulacro presentado, para no favorecer a quien repite más veces.
- Dado que no tengo ningún resultado calificado, cuando accedo a mi desempeño, entonces
  el sistema muestra un estado vacío que me invita a presentar simulacros, en lugar de
  filtros sin comparación posible.
- Dado que aplico cualquier filtro, entonces el percentil se recalcula manteniendo las
  reglas de visibilidad del estudiante (sin datos de terceros).

**Prioridad:** Should Have

# Épica HU-24. Analítica y generación de reportes de resultados Saber Pro

**Objetivo:** Permitir que docentes, coordinadores y vicerrectores consulten, analicen y generen reportes sobre el desempeño académico de los estudiantes en el módulo Saber Pro, de acuerdo con los permisos y responsabilidades de cada rol.

El sistema ofrecerá información individual y consolidada, indicadores de desempeño, filtros de consulta y herramientas de comparación. Incluirá además un análisis de acciones de mejora recomendadas generado con IA a partir de los informes y de los filtros de la consulta: para el docente sobre su curso, y para coordinación y vicerrectoría sobre la analítica institucional. Asimismo, permitirá exportar los reportes generados a archivos Excel (`.xlsx`) con una estructura clara, organizada y fácil de interpretar.

---

## HU-24.1. Consulta de resultados individuales y agregados por parte del docente

**Como** docente,  
**quiero** consultar los resultados individuales y agregados de los estudiantes de los cursos que tengo asignados,  
**para** realizar seguimiento a su desempeño e identificar sus fortalezas y dificultades.

**Criterios de aceptación:**

1. El sistema debe permitir al docente consultar los resultados de los estudiantes pertenecientes exclusivamente a los cursos que tiene asignados.
2. El docente debe poder consultar los resultados individuales de cada estudiante.
3. El sistema debe presentar indicadores agregados del curso, como promedio, distribución de resultados y porcentajes de desempeño.
4. El docente debe poder filtrar la información por curso y periodo académico.
5. El sistema debe impedir que el docente consulte información de cursos que no tiene asignados.

## HU-24.2. Consulta de desempeño por área y estructura académica por parte del docente

**Como** docente,  
**quiero** consultar el desempeño de mis estudiantes por área y por los componentes académicos que correspondan,  
**para** identificar las competencias y los contenidos que requieren mayor refuerzo.

**Criterios de aceptación:**

1. El sistema debe permitir consultar los resultados por cada área de Saber Pro.
2. Para las áreas que contemplen esta estructura, debe permitir consultar el desempeño por competencia y afirmación.
3. El sistema debe presentar los resultados de acuerdo con la estructura académica propia de cada área, sin imponer desgloses que no correspondan.
4. El docente debe poder filtrar los resultados por curso y periodo académico.
5. La información debe facilitar la identificación de fortalezas y aspectos por mejorar en el desempeño de los estudiantes.

## HU-24.3. Consulta de analítica académica institucional por parte del coordinador

**Como** coordinador,  
**quiero** consultar la analítica académica de todos los cursos de la institución,  
**para** realizar seguimiento al desempeño general de los estudiantes e identificar oportunidades de mejora en los procesos de preparación para Saber Pro.

**Criterios de aceptación:**

1. El sistema debe permitir al coordinador consultar información de todos los cursos de la institución.
2. Debe presentar indicadores generales de desempeño, como promedios, distribución de resultados y porcentajes de desempeño.
3. Debe permitir filtrar la información por curso, carrera y periodo académico.
4. Debe permitir comparar resultados entre cursos, carreras y periodos académicos.
5. Debe presentar el desempeño por área y, cuando la estructura académica lo permita, por competencia y afirmación.
6. La información debe facilitar la identificación de áreas con bajo desempeño y de tendencias académicas institucionales.

## HU-24.4. Consulta de indicadores ejecutivos por parte del vicerrector

**Como** vicerrector,  
**quiero** consultar indicadores consolidados del desempeño académico institucional en Saber Pro,  
**para** evaluar los resultados generales y apoyar la toma de decisiones estratégicas de la institución.

**Criterios de aceptación:**

1. El sistema debe permitir al vicerrector consultar información consolidada de todos los cursos de la institución.
2. Debe presentar indicadores institucionales generales, como promedios, porcentajes de desempeño y evolución de resultados entre periodos.
3. Debe permitir consultar resultados por carrera, curso, área y periodo académico.
4. Debe facilitar la comparación de resultados entre carreras y periodos académicos.
5. La información debe presentarse mediante indicadores y visualizaciones que faciliten su interpretación.
6. La vista debe estar orientada al seguimiento institucional y a la toma de decisiones, evitando la exposición innecesaria de datos individuales de estudiantes.

## HU-24.5. Generación de informes institucionales por parte del vicerrector

**Como** vicerrector,  
**quiero** generar informes consolidados sobre los resultados de Saber Pro,  
**para** disponer de información organizada que pueda utilizarse en procesos de seguimiento, evaluación y presentación de resultados ante instancias internas y externas.

**Criterios de aceptación:**

1. El sistema debe permitir generar informes a partir de los filtros y criterios de consulta seleccionados.
2. Los informes deben incluir los indicadores y resultados correspondientes al alcance de la consulta.
3. Los informes deben presentar información organizada y comprensible para facilitar su interpretación.
4. El sistema debe permitir generar informes con información consolidada de la institución, sus carreras y las áreas evaluadas.
5. Los informes generados deben poder exportarse mediante la funcionalidad definida en la HU-24.6.

## HU-24.6. Exportación de reportes a Excel por parte de docentes, coordinadores y vicerrectores

**Como** docente, coordinador o vicerrector,  
**quiero** exportar a Excel los reportes generados a partir de mis consultas,  
**para** disponer de información organizada que pueda analizar, compartir y utilizar en procesos académicos, administrativos e institucionales.

**Criterios de aceptación:**

1. El sistema debe permitir a los docentes, coordinadores y vicerrectores exportar los reportes que hayan generado desde sus respectivas vistas de analítica.
2. Los archivos deben generarse en formato Excel (`.xlsx`).
3. El archivo exportado debe contener la información correspondiente a los filtros, criterios y parámetros seleccionados durante la consulta.
4. El archivo debe presentar una estructura clara y profesional que facilite la lectura y comprensión de los datos.
5. Los archivos deben incluir, cuando corresponda:
   - Título descriptivo del reporte.
   - Fecha y hora de generación.
   - Periodo académico consultado.
   - Carrera y curso seleccionados, si aplican.
   - Áreas y componentes académicos incluidos en el reporte.
   - Indicadores y resultados obtenidos.
   - Descripción o leyenda de los indicadores para facilitar su interpretación.
6. La información debe organizarse en hojas de cálculo con nombres descriptivos cuando el volumen o tipo de información lo requiera.
7. Las tablas deben incluir encabezados claros, filtros, anchos de columna adecuados y formatos apropiados para números, porcentajes y fechas.
8. Los indicadores principales deben distinguirse visualmente de los datos de detalle, utilizando títulos, jerarquías y formatos consistentes.
9. El archivo debe evitar información técnica innecesaria, identificadores internos o abreviaturas que dificulten su comprensión.
10. La exportación debe respetar los permisos del rol que genera el reporte, evitando incluir información a la que dicho usuario no tenga acceso.
11. El sistema debe permitir descargar el archivo generado desde la interfaz.
12. Si ocurre un error durante la generación o descarga, el sistema debe informar al usuario y permitirle intentar nuevamente.
13. En la exportación de la analítica del curso por parte del docente, el archivo debe incluir una hoja "Acciones recomendadas" con el resumen y el plan de acciones generados con IA bajo los mismos filtros de la consulta (ver HU-24.7).
14. Si la IA no puede generar el análisis al momento de exportar, entonces la descarga continúa normalmente y la hoja "Acciones recomendadas" se incluye con una nota informativa en lugar del análisis: la exportación nunca falla por la IA.
15. En la exportación de la analítica institucional (coordinador y vicerrector) el archivo también debe incluir el análisis de acciones con IA en la hoja "Resumen", bajo los mismos filtros y la misma regla de degradación del criterio 14.

---

## HU-24.7. Análisis de acciones recomendadas con IA

**Como** docente, coordinador o vicerrector,  
**quiero** generar con IA un análisis de las acciones de mejora sugeridas a partir de los informes de analítica de mi consulta y de los filtros aplicados,  
**para** decidir el refuerzo del grupo o de la institución a partir de un plan priorizado.

**Criterios de aceptación:**

1. El docente debe poder solicitar el análisis desde la vista de analítica de su curso, y el coordinador y el vicerrector desde la vista de analítica institucional, mediante un botón explícito de generación.
2. El análisis debe generarse con los mismos filtros de la consulta vigente: en el curso (curso, simulacro, periodo académico, competencia, afirmación y parte de Inglés) y en la institución (curso, carrera, área, criterio y periodo). Al cambiar cualquier filtro, el análisis anterior deja de mostrarse hasta que se regenere.
3. La IA solo debe recibir datos agregados y desgloses de la consulta (indicadores, distribución, desempeño por área/competencia/afirmación/parte y focos de refuerzo; en la institución también comparativas por curso, carrera y periodo), nunca los resultados individuales ni datos personales de los estudiantes.
4. El resultado debe incluir un resumen y una lista de acciones, cada una con título, descripción y prioridad (alta, media o baja).
5. La interfaz debe comunicar que el análisis es de uso orientativo y no reemplaza el criterio académico.
6. Dado que no hay intentos calificados con los filtros aplicados, cuando el usuario solicita el análisis, entonces el sistema informa que no hay datos para analizar y no consulta a la IA.
7. Dado que la IA no puede generar un análisis válido, entonces el sistema informa el error y permite reintentar, sin afectar la analítica ni el resto del módulo.
8. El análisis generado debe incluirse en la exportación a Excel de la consulta respectiva según lo definido en la HU-24.6.

---

## Reglas generales de acceso de la épica

| Rol | Alcance de la información |
|---|---|
| Docente | Resultados individuales y agregados de sus cursos asignados. |
| Coordinador | Analítica consolidada de todos los cursos de la institución. |
| Vicerrector | Indicadores e informes consolidados de toda la institución, orientados a la toma de decisiones y presentación de resultados. |

**Consideraciones:**

- El rol Administrador no forma parte de esta épica.
- Cada rol únicamente podrá consultar y exportar información correspondiente a sus permisos.
- La estructura del análisis debe respetar las particularidades académicas de cada área Saber Pro.
- La exportación a Excel debe mantener la misma información y el mismo alcance de permisos de la consulta original.
- El análisis de acciones recomendadas con IA (HU-24.7) está disponible para docentes (alcance de su curso), coordinadores y vicerrectores (alcance institucional). Se genera bajo los filtros de la consulta respectiva y nunca expone datos individuales de los estudiantes.

## 2. Estructura para generación de contenido

No todas las áreas utilizan la misma estructura.

Cuando corresponda, utilizar:

```
Competencia
→ Afirmación
→ Evidencia
→ contenido/contexto
```

Pero **NO** imponer esta estructura a módulos que tienen otra forma de evaluación.

### Razonamiento Cuantitativo

**Competencias:**

1. **Interpretación y representación**
   - Afirmación 1: Comprende y transforma la información cuantitativa y esquemática
     presentada en distintos formatos.
     - Evidencia 1.1: Da cuenta de las características básicas de la información
       presentada en diferentes formatos, como series, gráficas, tablas y esquemas.
     - Evidencia 1.2: Transforma la representación de una o más piezas de información.

2. **Formulación y ejecución**
   - Afirmación 2: Frente a un problema que involucre información cuantitativa, plantea
     e implementa estrategias que lleven a soluciones adecuadas.
     - Evidencia 2.1: Diseña planes para la solución de problemas que involucran
       información cuantitativa o esquemática.
     - Evidencia 2.2: Ejecuta un plan de solución para un problema que involucra
       información cuantitativa o esquemática.
     - Evidencia 2.3: Resuelve un problema que involucra información cuantitativa o
       esquemática.

3. **Argumentación**
   - Afirmación 3: Valida procedimientos y estrategias matemáticas utilizadas para dar
     solución a problemas.
     - Evidencia 3.1: Plantea afirmaciones que sustentan o refutan una interpretación
       dada a la información disponible en el marco de la solución de un problema.
     - Evidencia 3.2: Argumenta a favor o en contra de un procedimiento para resolver
       un problema a la luz de criterios presentados o establecidos.
     - Evidencia 3.3: Establece la validez o pertinencia de una solución propuesta a un
       problema dado.

**Distribución aproximada:**
- Interpretación y representación: 33%
- Formulación y ejecución: 33%
- Argumentación: 34%

**Contenidos (catálogo ICFES del área):**

Estadística:
- tipos de representación de datos: tablas y gráficos
- intersección, unión y contenencia de conjuntos
- conteos simples mediante principios de suma y multiplicación
- azar y probabilidad
- promedio
- rango estadístico
- población y muestra
- nociones de inferencia muestral
- error de estimación

Álgebra y cálculo:
- fracciones
- razones
- números decimales
- porcentajes
- suma
- resta
- multiplicación
- división
- potenciación
- notación científica
- relaciones lineales y afines
- razones de cambio
- tasas de interés
- tasas cambiarias
- velocidad
- aceleración

Geometría:
- triángulos
- círculos
- paralelogramos
- esferas
- paralelepípedos rectos
- cilindros
- medidas
- paralelismo
- ortogonalidad entre rectas
- desigualdad triangular
- sistema de coordenadas cartesianas

**Contextos:**
- Familiares o personales: finanzas personales, gestión del hogar, transporte, salud,
  recreación.
- Laborales u ocupacionales: tareas que se desarrollan en el trabajo siempre y cuando no
  requieran conocimientos o habilidades técnicas propias de una ocupación específica.
- Divulgación científica: situaciones propias de la ciencia que son de conocimiento
  público por la naturalidad de su lenguaje o por su importancia social y cultural.
- Comunitarios o sociales: interacción social de los ciudadanos y aquello que es propio
  de la sociedad en su conjunto; política, economía, convivencia y cuidado del
  medioambiente.

### Lectura Crítica

**Competencia general:** Comprensión lectora

**Afirmaciones:**

1. Identifica y entiende los contenidos locales que conforman un texto.
   - Evidencia 1.1: Entiende el significado de los elementos locales que constituyen un
     texto.
   - Evidencia 1.2: Identifica los eventos narrados de manera explícita en un texto
     —literario, descriptivo, caricatura o cómic— y los personajes involucrados, si los
     hay.

2. Comprende cómo se articulan las partes de un texto para darle un sentido global.
   - Evidencia 2.1: Comprende la estructura formal de un texto y la función de sus
     partes.
   - Evidencia 2.2: Identifica y caracteriza las diferentes voces o situaciones
     presentes en un texto.
   - Evidencia 2.3: Comprende las relaciones entre diferentes partes o enunciados de un
     texto.
   - Evidencia 2.4: Identifica y caracteriza las ideas o afirmaciones presentes en un
     texto informativo.
   - Evidencia 2.5: Identifica el tipo de relación existente entre diferentes elementos
     de un texto discontinuo.

3. Reflexiona a partir de un texto y evalúa su contenido.
   - Evidencia 3.1: Establece la validez e implicaciones de un enunciado de un texto
     argumentativo o expositivo.
   - Evidencia 3.2: Establece relaciones entre un texto y otros textos o enunciados.
   - Evidencia 3.3: Reconoce contenidos valorativos presentes en un texto.
   - Evidencia 3.4: Reconoce las estrategias discursivas en un texto.
   - Evidencia 3.5: Contextualiza adecuadamente un texto o la información contenida en
     este.

**Tipos de texto:**

Continuos literarios:
- novela
- cuento
- dramaturgia

Continuos informativos:
- ensayo
- columna de opinión
- crónica

Discontinuos literarios:
- caricatura
- cómic

Discontinuos informativos:
- etiqueta
- infografía
- tabla
- diagrama
- aviso publicitario
- manual
- reglamento

**Distribución aproximada:**
- Contenidos locales: 26%
- Articulación global: 40%
- Reflexión y evaluación: 34%

Los textos utilizados tienen **máximo 500 palabras** según la información proporcionada.

### Competencias Ciudadanas

**Competencias:**
1. Conocimientos
2. Argumentación
3. Multiperspectivismo
4. Pensamiento sistémico

**Conocimientos** (Competencia):
- Afirmación 1: Comprende qué es la Constitución política de Colombia y sus principios
  fundamentales.
  - Evidencia 1.1: Conoce las características básicas de la Constitución.
  - Evidencia 1.2: Reconoce que la Constitución promueve la diversidad étnica y cultural
    del país, y que es deber del Estado protegerla.
  - Evidencia 1.3: Comprende que Colombia es un Estado Social de Derecho e identifica sus
    características.
- Afirmación 2: Conoce los derechos y deberes que la Constitución consagra.
  - Evidencia 2.1: Conoce los derechos fundamentales de los individuos.
  - Evidencia 2.2: Reconoce situaciones en las que se protegen o vulneran los derechos
    sociales, económicos y culturales consagrados en la Constitución.
  - Evidencia 2.3: Conoce los derechos colectivos y del ambiente consagrados en la
    Constitución.
  - Evidencia 2.4: Conoce que la Constitución consagra deberes de los ciudadanos.
- Afirmación 3: Conoce la organización del Estado de acuerdo con la Constitución.
  - Evidencia 3.1: Conoce las funciones y alcances de las ramas del poder y de los
    organismos de control.
  - Evidencia 3.2: Conoce los mecanismos que los ciudadanos tienen a su disposición para
    participar activamente en la democracia y para garantizar el respeto de sus derechos.

**Argumentación** (Competencia):
- Afirmación 4: Analiza y evalúa la pertinencia y solidez de enunciados y discursos.
  - Evidencia 4.1: Devela prejuicios e intenciones en enunciados o argumentos.
  - Evidencia 4.2: Valora la solidez y pertinencia de enunciados o argumentos.

**Multiperspectivismo** (Competencia):
- Afirmación 5: Reconoce la existencia de diferentes perspectivas en situaciones en donde
  interactúan diferentes partes.
  - Evidencia 5.1: En situaciones de interacción, reconoce las posiciones o intereses de
    las partes presentes y puede identificar un conflicto.
  - Evidencia 5.2: Reconoce que las cosmovisiones, ideologías y roles sociales determinan
    diferentes argumentos, posiciones y conductas.
- Afirmación 6: Analiza las diferentes perspectivas presentes en situaciones en donde
  interactúan diferentes partes.
  - Evidencia 6.1: Compara las perspectivas de diferentes actores.
  - Evidencia 6.2: Establece relaciones entre las perspectivas de los individuos
    presentes en un conflicto y sus propuestas de solución.

**Pensamiento sistémico** (Competencia):
- Afirmación 7: Comprende que los problemas y soluciones involucran distintas dimensiones
  y reconoce relaciones entre estas.
  - Evidencia 7.1: Establece relaciones que hay entre las dimensiones presentes en una
    situación problemática.
  - Evidencia 7.2: Analiza los efectos, en distintas dimensiones, que tendría una
    solución.

**Distribución aproximada:**
- Conocimientos: 30%
- Argumentación: 20%
- Multiperspectivismo: 30%
- Pensamiento sistémico: 20%

### Comunicación Escrita

**NO** crear una estructura artificial de Competencia → Afirmación → Evidencia.

Según la información proporcionada, se trabaja como **pregunta abierta** para producir un
**texto argumentativo de máximo dos páginas** a partir de una temática.

**Aspectos evaluados (criterios de calificación):**
1. Planteamiento del texto: desarrolla el tema propuesto y construye y desarrolla su
   posición; indica el sentido en que se toma cada elemento informativo del contexto y lo
   analiza desde perspectivas no mencionadas allí; elabora la información sin copiarla.
   Calificación baja si el contenido no es claro, hay ambigüedades, repeticiones
   innecesarias, redundancias o copia del contexto sin elaboración.
2. Organización del texto: secuencialidad, cohesión, conectores, puntuación,
   jerarquización de la información y evidencia de planeación (esquemas adecuados al tipo
   de tarea, partes bien definidas). Calificación baja si hay jerarquización deficiente,
   unidades que no construyen textos cohesivos o información impertinente o irrelevante.
3. Forma de expresión: lenguaje, vocabulario, propósito comunicativo y recursos de
   expresión; lenguaje apropiado para el auditorio y afín al propósito comunicativo
   (sustentar un planteamiento, demostrar una afirmación, justificar una opinión,
   explicar un punto de vista), vocabulario adecuado y cierta elaboración con recursos
   estilísticos (metáforas, comparaciones, citas). Calificación baja si no se detecta la
   intención de provocar una reacción en el lector o si el manejo del lenguaje impide la
   comprensión.

**Para el sistema, utilizar:**

```
Comunicación Escrita
→ tipo de tarea: texto argumentativo
→ tema/problemática
→ contexto
→ pregunta/consigna
```

- La IA puede generar situaciones, temas o consignas de práctica.
- **No tratar Comunicación Escrita como preguntas MCQ.**

### Inglés

**NO** imponer la estructura competencia → afirmación → evidencia.

El módulo evalúa comunicación efectiva en inglés y clasifica desempeño según **niveles del
MCER**.

Tiene **7 partes**:

- **Parte 1 — 11%**: tarea de **relacionar** descripciones con palabras, NO es de opción
  múltiple. Estructura en el sistema: **5 descripciones** y **8 palabras** listadas de la letra
  **A a la H**; exactamente 5 de las 8 palabras son las respuestas (una por descripción) y las
  3 restantes son distractores que no corresponden a ninguna descripción. Por decisión del
  equipo, el ítem **no almacena el ejemplo** del test oficial: 8 = 5 respuestas + 3 distractores.
  En la base de datos el par descripción→palabra vive en el campo `relaciones` del contenido
  (`respuesta_correcta` queda vacía), y un mismo ítem solo puede resolverse con `parte = 1`.
- **Parte 2 — 11%**: avisos; identificar dónde podría encontrarse el aviso. 3 opciones.
- **Parte 3 — 11%**: primera parte de conversación; seleccionar opción que completa la
  conversación. 3 opciones.
- **Parte 4 — 18%**: texto de conocimiento general con espacios; seleccionar palabra
  adecuada. 3 opciones.
- **Parte 5 — 16%**: texto de conocimiento general; responder basándose en información
  explícita usando paráfrasis. 3 opciones.
- **Parte 6 — 11%**: texto de conocimiento general; inferir información. 4 opciones.
- **Parte 7 — 22%**: texto de conocimiento general con espacios; seleccionar palabra
  adecuada. 4 opciones.

**Generación por bloque completo (una parte = una fila del banco):** cada parte se
genera como la parte **completa del examen**, no pregunta por pregunta, y se persiste en
una sola fila de `ContenidoBancoSaberPro`. La cantidad de ítems de cada parte la define
`catalogo_saber_pro.PREGUNTAS_POR_PARTE_INGLES` (partes 1 y 2 y 3 = 5 ítems; 4 = 8
espacios; 5 = 7 preguntas; 6 = 5 preguntas; 7 = 10 espacios). Por eso el formulario de
generación **no pide `cantidad` en Inglés** y la vista fuerza `cantidad = 1`. La parte 1
guarda su contenido en `relaciones`; las partes **2 a 7** guardan la lista de preguntas
del bloque en el campo **`preguntas`** (`[{enunciado, opciones, respuesta_correcta}]`):
las partes 2 y 3 son ítems autocontenidos (sin texto base) mientras las partes **4 a 7
comparten un texto base** en `contexto` — en las partes 4 y 7 ese texto usa espacios
numerados `__1__`… `__N__` (uno por pregunta), validados por el backend y verificados por
el agente.

**Verificación de estructura (confirmada):** la tarea de **relacionar** es **únicamente la
parte 1**; no se repite en ninguna otra parte. Se contrastó el cuadernillo ICFES 2018
donde el relacionar era la parte 2 (numeración de ese año) con las guías oficiales
vigentes (ICFES y fuentes académicas 2025-2026): la estructura actual de 7 partes es la
que se lista arriba. Al mapear ejemplos de cuadernillos antiguos hay que hacerlo **por
tarea**, no por número de parte del PDF. Las partes 2 y 7 no tienen ítem auténtico en
los cuadernillos cargados (en 2018 la parte 2 era el relacionar y no existía un cloze de
4 opciones).

**Referencia ICFES para la IA:** el agente generador inyecta ejemplos auténticos como
contexto (`backend_lairn/apps/saber_pro/services/muestras_icfes/`, un archivo por área).
Esos ejemplos son solo **modelo de formato, extensión y nivel**: la instrucción del
prompt prohíbe copiarlos textualmente y exige crear variaciones nuevas. Su uso respeta
la condición "fines académicos" y el derecho de cita de las condiciones del ICFES.

## 3. Reglas para la IA generadora

Cuando una futura tarea implique generar preguntas o contenido:

- Respetar el módulo/área solicitado.
- Respetar la estructura de evaluación correspondiente a ese módulo.
- No asignar competencia, afirmación o evidencia cuando el módulo no utilice esa estructura.
- No mezclar estructuras entre áreas.
- Mantener las relaciones entre competencia, afirmación y evidencia cuando correspondan.
- Utilizar los contenidos y contextos definidos para el área.
- En selección múltiple, respetar la cantidad de opciones definida por la HU y por la
  estructura del módulo.
- Para contenido destinado a simulacros, recordar que solo contenido aprobado por el
  docente puede utilizarse.
- La IA no debe asistir ni dar retroalimentación al estudiante durante la presentación de
  un simulacro.
- El docente debe revisar y aprobar contenido generado antes de incorporarlo al banco.

## 4. Relación con las otras skills

Esta Skill define **QUÉ** debe hacer funcionalmente Saber Pro.

Para **CÓMO** implementarlo:

- Frontend → utilizar también `frontend`.
- Backend → utilizar también `backend`.
- Interfaces visuales → utilizar obligatoriamente `institutional-ui`.

No duplicar las convenciones técnicas de `frontend`/`backend` ni los lineamientos visuales
institucionales.

## 5. Regla de fuente de verdad

Si una futura solicitud contradice una Historia de Usuario o la estructura académica
definida aquí:

1. Identificar la contradicción.
2. No asumir cuál requisito es correcto.
3. Informar al usuario de la contradicción.
4. Solicitar definición antes de implementar si la contradicción afecta el comportamiento
   del sistema.

## Pendientes documentados

- Sin pendientes en Competencias Ciudadanas: las descripciones de las evidencias 5.1,
  5.2, 6.1 y 6.2 y las evidencias individuales de Conocimientos fueron proporcionadas por
  la fuente oficial y ya se transcriben literalmente en esta Skill.
- El resto de distribuciones, estructuras y criterios se mantienen tal como fueron
  proporcionados.

## Fuente literal en el código

Los textos de competencias, afirmaciones, evidencias, contenidos, contextos, tipos de
texto y partes de Inglés de esta sección son la transcripción literal de la estructura
oficial. En el backend viven en dos lugares que deben mantenerse al día con esta Skill:

- `backend_lairn/apps/saber_pro/management/commands/seed_saber_pro.py` — jerarquía
  competencia → afirmación → evidencia (persistida en base de datos).
- `backend_lairn/apps/saber_pro/services/agente_saber_pro.py` y
  `services/catalogo_saber_pro.py` — contenidos, contextos, distribuciones porcentuales,
  tipos de texto, partes de Inglés y consignas de Comunicación Escrita (se inyectan en
  el prompt de generación).

Si esta Skill y ese código difieren, la estructura oficial manda: actualizar ambos.