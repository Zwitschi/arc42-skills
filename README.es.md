# arc42-skills

**Idiomas:** [English](README.md) · [Deutsch](README.de.md) · [Español](README.es.md)

Un conjunto de skills independiente del agente para crear y mantener documentación de arquitectura de software con **arc42**, ampliado con modelado **Domain-Driven Design (DDD)** que se ubica en las secciones correctas de arc42.

Es un conjunto de skills nuevo, escrito desde cero por Georg Sinn <zwitschi82@gmail.com>. No es un fork de ningún repositorio existente. En [Credits](#credits) se citan los materiales que inspiraron su diseño.

## Qué contiene

| Skill                           | Propósito                                                                                                                                                                 |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `skills/arc42-architecture/`    | Skill principal: crear, ampliar y mantener documentación arc42. Incluye una guía numerada para cada una de las 12 secciones y una plantilla Markdown lista para rellenar. |
| `skills/arc42-init/`            | Genera un documento arc42 nuevo a partir de la plantilla (secciones, IDs, carpeta de diagramas y carpeta opcional de ADR).                                                |
| `skills/arc42-review/`          | Revisa una sección o el documento completo por completitud, consistencia y calidad.                                                                                       |
| `skills/arc42-lint/`            | Comprueba mecánicamente la consistencia entre secciones (IDs, nombres, referencias).                                                                                      |
| `skills/arc42-ddd/`             | Facilita DDD estratégico y táctico, ubicando cada artefacto en su sección de arc42.                                                                                       |
| `skills/togaf-architecture/`    | Aplica las fases ADM de TOGAF 10 (Preliminary, A–H), principios y gobernanza de arquitectura, trasladando los resultados a arc42.                                         |
| `skills/solution-architecture/` | Da forma a una arquitectura de solución: contexto, evaluación de opciones, solución acordada y hoja de ruta.                                                              |
| `skills/itsm-itil/`             | Documenta gestión de servicios IT con ITIL 4: dimensiones, cadena de valor, catálogo de servicios, 34 prácticas y madurez basada en evidencias.                           |
| `skills/diagram-mermaid/`       | Diagramas Mermaid con las convenciones y la paleta del repositorio.                                                                                                       |
| `skills/diagram-uml/`           | Diagramas UML 2.5 de clases, secuencia, estados, actividad, componentes, despliegue, casos de uso y paquetes.                                                             |
| `skills/diagram-c4/`            | Vistas C4: System Context, Container, Component, Code, Dynamic y Deployment.                                                                                              |
| `skills/diagram-erd/`           | Diagramas entidad-relación en nivel conceptual, lógico y físico.                                                                                                          |

La estructura canónica de documentación sigue la [plantilla oficial arc42](https://github.com/arc42/arc42-template), edición inglesa **9.1.3** (noviembre de 2026).

## Estructura del repositorio

```text
arc42-skills/
├── .editorconfig              # configuración del editor
├── .gitignore                 # archivos excluidos de git
├── .markdownlint-cli2.jsonc   # configuración de lint de Markdown
├── .prettierignore            # lista de ignorados de Prettier
├── .prettierrc                # reglas de formato de Prettier
├── AGENTS.md                  # instrucciones neutrales para agentes (única fuente de verdad)
├── README.md                  # este archivo (inglés)
├── README.de.md               # traducción al alemán
├── README.es.md               # traducción al español
├── LICENSE                    # CC BY-SA 4.0, Georg Sinn
├── install.sh                 # copia skills y adaptadores en un proyecto para los agentes elegidos
├── bin/arc42-skills.mjs       # CLI de npx con las mismas opciones que install.sh (también Windows nativo)
├── package.json               # scripts npm de formato, lint y comprobación
├── package-lock.json
├── skills/                    # definiciones canónicas de skills (formato portátil SKILL.md)
│   ├── arc42-architecture/
│   │   ├── SKILL.md
│   │   ├── references/        # guías 01…12, convenciones, house style
│   │   └── assets/arc42-template.md
│   ├── arc42-init/
│   ├── arc42-review/
│   ├── arc42-lint/
│   ├── arc42-ddd/
│   ├── togaf-architecture/
│   ├── solution-architecture/
│   ├── itsm-itil/
│   ├── diagram-mermaid/
│   ├── diagram-uml/
│   ├── diagram-c4/
│   └── diagram-erd/
└── agents/                    # adaptadores ligeros por framework de agente
    ├── README.md              # resumen de adaptadores
    ├── claude/                # CLAUDE.md + manifiesto de plugin de Claude Code
    ├── codex/                 # AGENTS.md
    ├── pi/                    # AGENTS.md
    ├── openclaw/              # AGENTS.md + puente de skills
    ├── cursor/                # .cursor/rules/*.mdc
    ├── copilot/               # .github/copilot-instructions.md
    ├── windsurf/              # .windsurf/rules/*.md
    ├── gemini/                # GEMINI.md
    └── generic/               # AGENTS.md para cualquier otro agente
```

## Instalación

Las skills son Markdown plano. Puedes copiarlas a mano, usar el instalador Bash (`install.sh`) o ejecutar la CLI de Node.js con `npx`. El script Bash funciona en Linux, macOS y Windows (mediante WSL o Git Bash); la CLI de `npx` también funciona en Linux, macOS y Windows, incluido PowerShell nativo. Más abajo está la instrucción de copia manual con PowerShell para Windows.

### npx (Node.js 18+)

La CLI de `npx` acepta las mismas opciones que `install.sh`:

```bash
npx --yes github:Zwitschi/arc42-skills --target /path/to/project --agent all
```

Cuando el paquete esté publicado en npm, también funciona la forma corta:

```bash
npx arc42-skills --target /path/to/project --agent all
```

Para una instalación a nivel de usuario, omite `--target` y añade `--scope user` (p. ej. `npx --yes github:Zwitschi/arc42-skills --scope user --agent openclaw`).

### Linux

```bash
cd /path/to/arc42-skills
./install.sh --target /path/to/project --agent all
```

Valores admitidos de `--agent`: `claude`, `codex`, `pi`, `openclaw`, `cursor`, `copilot`, `windsurf`, `gemini`, `generic`, `all`.

Opciones (idénticas para `install.sh` y la CLI de `npx`):

- `--target <dir>` — directorio del proyecto (obligatorio con `--scope project`; innecesario con `--scope user`). Las rutas relativas y `~` se resuelven desde la shell actual.
- `--agent <id|all>` — un agente o todos (por defecto `all`).
- `--scope project|user` — instala en el proyecto (por defecto) o en la configuración del usuario (`~/.claude/skills`, `~/.agents/skills`, `~/.pi/agent/skills`, `~/.gemini/skills`, `~/.cursor/skills`). `copilot` y `windsurf` no tienen carpeta estándar de skills a nivel de usuario; el instalador lo avisa y los omite, así que usa `--scope project` con esos agentes. Para una instalación a nivel de usuario, omite `--target`, p. ej. `./install.sh --scope user --agent openclaw`.
- `--force` — sobrescribe archivos existentes (por defecto: los omite).

Ambos instaladores solo crean archivos dentro del proyecto destino (o de las carpetas de skills de usuario indicadas). Nunca sobrescriben un documento de arquitectura existente.

### Windows

**Opción 1 — WSL o Git Bash** (recomendada, ejecuta el mismo script):

```bash
# WSL
cd /mnt/c/path/to/arc42-skills
./install.sh --target /mnt/c/path/to/project --agent all

# Git Bash
cd /c/path/to/arc42-skills
./install.sh --target /c/path/to/project --agent claude
```

Si el script no es ejecutable, lánzalo explícitamente con `bash install.sh ...`. No hacen falta permisos de administrador. Para una instalación a nivel de usuario en Git Bash o WSL, omite `--target` y añade `--scope user`, p. ej. `./install.sh --scope user --agent openclaw`.

**Opción 2 — Windows PowerShell** (copia nativa, sin WSL). Sustituye `C:\path\to\arc42-skills` por la ruta de tu checkout y ejecuta desde la raíz del proyecto:

```powershell
$src = "C:\path\to\arc42-skills"
New-Item -ItemType Directory -Force -Path .claude\skills | Out-Null
Copy-Item -Recurse -Force "$src\skills\*" .claude\skills\
Copy-Item "$src\agents\claude\CLAUDE.md" .\CLAUDE.md
```

Para otros agentes usa el mismo patrón con los destinos de la tabla [Instalación manual](#instalación-manual) — por ejemplo Codex u OpenClaw:

```powershell
$src = "C:\path\to\arc42-skills"
New-Item -ItemType Directory -Force -Path .agents\skills | Out-Null
Copy-Item -Recurse -Force "$src\skills\*" .agents\skills\
Copy-Item "$src\agents\codex\AGENTS.md" .\AGENTS.md
```

Para Cursor, Copilot o Windsurf crea también la carpeta de reglas y copia el adaptador, p. ej. `New-Item -ItemType Directory -Force .cursor\rules` y `Copy-Item "$src\agents\cursor\.cursor\rules\arc42-skills.mdc" .cursor\rules\`.

**Opción 3 — npx (Node.js 18+)** (PowerShell nativo, sin WSL ni Git Bash):

```powershell
npx --yes github:Zwitschi/arc42-skills --target C:\path\to\project --agent all
```

### macOS

macOS incluye Bash 3.2; `install.sh` es compatible con ella y no necesita paquetes de Homebrew:

```bash
cd /path/to/arc42-skills
bash ./install.sh --target ~/projects/my-app --agent all
```

Si `./install.sh` devuelve `Permission denied` (por ejemplo tras descomprimir un archivo), invocarlo con `bash` como arriba evita cambiar permisos. Con `--scope user` se instala en las carpetas de skills de usuario indicadas arriba en lugar de un proyecto. Si Gatekeeper puso la descarga en cuarentena, límpiala con `xattr -d com.apple.quarantine install.sh` o trabaja desde un checkout normal de git. También puedes usar la CLI de `npx`: `npx --yes github:Zwitschi/arc42-skills --target ~/projects/my-app --agent all`.

### Instalación manual

| Agente         | Skills en                                                                           | Adaptador en                           |
| -------------- | ----------------------------------------------------------------------------------- | -------------------------------------- |
| Claude Code    | `.claude/skills/`                                                                   | `CLAUDE.md`                            |
| Codex          | `.agents/skills/`                                                                   | `AGENTS.md`                            |
| Pi             | `.pi/skills/` (o `~/.pi/agent/skills`)                                              | `AGENTS.md`                            |
| OpenClaw       | `.agents/skills/` (o `~/.agents/skills/`; granja de symlinks `~/.openclaw/skills/`) | `AGENTS.md` en el workspace del agente |
| Cursor         | `.cursor/skills/`                                                                   | `.cursor/rules/arc42-skills.mdc`       |
| GitHub Copilot | `.github/skills/`                                                                   | `.github/copilot-instructions.md`      |
| Windsurf       | `.windsurf/skills/`                                                                 | `.windsurf/rules/arc42-skills.md`      |
| Gemini CLI     | `.gemini/skills/` (o `~/.gemini/skills`)                                            | `GEMINI.md`                            |
| Cualquier otro | `.agents/skills/`                                                                   | `AGENTS.md`                            |

## Convenciones de documentación

- Los documentos viven en `docs/arc42/` (un archivo por sección, `01_introduction_and_goals.md` … `12_glossary.md`) o en un único `docs/arc42/arc42.md`. Se admiten ambos formatos.
- Los diagramas son texto versionado (`mermaid` por defecto; se aceptan PlantUML/C4, Structurizr o exportaciones de draw.io). Cada diagrama vive en `docs/arc42/diagrams/` y se referencia desde la sección, nunca se incrusta como imagen.
- Los IDs estables permiten comprobar la consistencia entre secciones:
  - `QG-1`: objetivos de calidad (sección 1.2)
  - `QC-1`: características/categorías de calidad (p. ej. ISO 25010; secciones 1.2 y 10)
  - `QS-1`: escenarios de calidad (sección 10.2)
  - `IF-1`: interfaces externas (sección 3)
  - `BB-1`: bloques de construcción (sección 5)
  - `RS-1`: escenarios de tiempo de ejecución (sección 6)
  - `INF-1`: elementos de infraestructura (sección 7)
  - `CON-1`: conceptos transversales (sección 8)
  - `ADR-1`: decisiones de arquitectura (sección 9)
  - `RISK-1`: riesgos y deuda técnica (sección 11)
- Las secciones de arc42 son opcionales; las skills nunca inventan contenido que los interesados no hayan aportado. Las respuestas desconocidas se marcan como `TBD` con la pregunta pendiente.

## Credits

Estructura canónica:

- Plantilla arc42: <https://github.com/arc42/arc42-template> (v9.1.3-EN, nov. 2026)
- TOGAF (The Open Group Architecture Framework): <https://en.wikipedia.org/wiki/TOGAF>
- Solution architecture: <https://en.wikipedia.org/wiki/Solution_architecture>
- IT service management: <https://en.wikipedia.org/wiki/IT_service_management>
- Documentación arc42: <https://docs.arc42.org>
- Modelo de calidad arc42: <https://quality.arc42.org>

Referencias de diseño de skills (solo ideas; no se copió texto, crédito a quien lo merece):

- MonsieurBon/arc42-skill: <https://github.com/MonsieurBon/arc42-skill>
- MSiccDev/arc42-toolkit: <https://github.com/MSiccDev/arc42-toolkit>
- ForceInjection/domain-driven-design-skills: <https://github.com/ForceInjection/domain-driven-design-skills>
- deeparchi-ai/ddd-skill: <https://github.com/deeparchi-ai/ddd-skill>
- ddd-crew/ddd-starter-modelling-process: <https://github.com/ddd-crew/ddd-starter-modelling-process>
- ddd-crew/context-mapping: <https://github.com/ddd-crew/context-mapping>
- ddd-crew/domain-message-flow-modelling: <https://github.com/ddd-crew/domain-message-flow-modelling>
- salimramirez/agent-skills: <https://github.com/salimramirez/agent-skills>
- deeparchi-ai/togaf-skill: <https://github.com/deeparchi-ai/togaf-skill>
- bhubanmm/togaf-advisor: <https://github.com/bhubanmm/togaf-advisor>
- gauravs19/enterprise-architecture-skill: <https://github.com/gauravs19/enterprise-architecture-skill>
- Modular-Earth-LLC/solutions-architecture-agent: <https://github.com/Modular-Earth-LLC/solutions-architecture-agent>
- bouob/sysadmin-skills: <https://github.com/bouob/sysadmin-skills>

## Licencia

[CC BY-SA 4.0](LICENSE) © 2026 Georg Sinn <zwitschi82@gmail.com>.
