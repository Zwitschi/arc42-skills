# arc42-skills

**Sprachen:** [English](README.md) · [Deutsch](README.de.md) · [Español](README.es.md)

Ein agentenunabhängiges Skill-Set für das Erstellen und Pflegen von Softwarearchitektur-Dokumentation mit **arc42**, ergänzt um **Domain-Driven Design (DDD)**-Modellierung, die in den richtigen arc42-Kapiteln landet.

Dies ist ein neu geschriebenes, unabhängiges Skill-Set von Georg Sinn <zwitschi82@gmail.com>. Es ist kein Fork eines bestehenden Repositorys. Die Materialien, die das Design beeinflusst haben, stehen unter [Credits](#credits).

## Inhalt

| Skill                           | Zweck                                                                                                                                                         |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `skills/arc42-architecture/`    | Zentrale Skill: erstellt, erweitert und pflegt arc42-Dokumentation. Enthält einen Leitfaden für jedes der 12 Kapitel sowie eine ausfüllbare Markdown-Vorlage. |
| `skills/arc42-init/`            | Legt ein neues arc42-Dokument aus der Vorlage an (Kapitel, IDs, Diagrammordner und optionaler ADR-Ordner).                                                    |
| `skills/arc42-review/`          | Prüft ein Kapitel oder das gesamte Dokument auf Vollständigkeit, Konsistenz und Qualität.                                                                     |
| `skills/arc42-lint/`            | Prüft die Konsistenz zwischen Kapiteln mechanisch (IDs, Namen, Verweise).                                                                                     |
| `skills/arc42-ddd/`             | Unterstützt strategische und taktische DDD-Modellierung und ordnet jedes Ergebnis dem richtigen arc42-Kapitel zu.                                             |
| `skills/togaf-architecture/`    | Wendet TOGAF-10-ADM-Phasen (Preliminary, A–H), Prinzipien und Architektur-Governance an und überträgt die Ergebnisse in arc42.                                |
| `skills/solution-architecture/` | Gestaltet eine Lösungsarchitektur: Kontext, Optionsbewertung, beschlossene Lösung und Roadmap.                                                                |
| `skills/itsm-itil/`             | Dokumentiert IT-Service-Management mit ITIL 4: Dimensionen, Wertschöpfungskette, Servicekatalog, 34 Practices, evidenzbasierte Reifegrade.                    |
| `skills/diagram-mermaid/`       | Mermaid-Diagramme mit den Diagrammkonventionen und der Palette des Repositorys.                                                                               |
| `skills/diagram-uml/`           | UML-2.5-Klassen-, Sequenz-, Zustands-, Aktivitäts-, Komponenten-, Verteilungs-, Anwendungsfall- und Paketdiagramme.                                           |
| `skills/diagram-c4/`            | C4-Ansichten: System Context, Container, Component, Code, Dynamic und Deployment.                                                                             |
| `skills/diagram-erd/`           | Entity-Relationship-Diagramme auf konzeptioneller, logischer und physischer Ebene.                                                                            |

Die kanonische Dokumentationsstruktur folgt der offiziellen [arc42-Vorlage](https://github.com/arc42/arc42-template), englische Ausgabe **9.1.3** (November 2026).

## Repository-Aufbau

```text
arc42-skills/
├── .editorconfig              # Editor-Einstellungen
├── .gitignore                 # von Git ausgeschlossene Dateien
├── .markdownlint-cli2.jsonc   # Markdown-Lint-Konfiguration
├── .prettierignore            # Prettier-Ignorierliste
├── .prettierrc                # Prettier-Formatierungsregeln
├── AGENTS.md                  # agentenneutrale Anweisungen (Single Source of Truth)
├── README.md                  # diese Datei (Englisch)
├── README.de.md               # deutsche Übersetzung
├── README.es.md               # spanische Übersetzung
├── LICENSE                    # CC BY-SA 4.0, Georg Sinn
├── install.sh                 # kopiert Skills und Adapter für gewählte Agenten in ein Projekt
├── bin/arc42-skills.mjs       # npx-CLI mit denselben Optionen wie install.sh (auch natives Windows)
├── package.json               # npm-Skripte für Formatierung, Lint und Check
├── package-lock.json
├── skills/                    # kanonische Skill-Definitionen (portables SKILL.md-Format)
│   ├── arc42-architecture/
│   │   ├── SKILL.md
│   │   ├── references/        # Leitfäden 01…12, Konventionen, House Style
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
└── agents/                    # schlanke Adapter je Agent-Framework
    ├── README.md              # Adapter-Übersicht
    ├── claude/                # CLAUDE.md + Claude-Code-Plugin-Manifest
    ├── codex/                 # AGENTS.md
    ├── pi/                    # AGENTS.md
    ├── openclaw/              # AGENTS.md + Skill-Brücke
    ├── cursor/                # .cursor/rules/*.mdc
    ├── copilot/               # .github/copilot-instructions.md
    ├── windsurf/              # .windsurf/rules/*.md
    ├── gemini/                # GEMINI.md
    └── generic/               # AGENTS.md für jeden anderen Agenten
```

## Installation

Die Skills sind reines Markdown. Du kannst sie von Hand kopieren, das Bash-Installationsskript (`install.sh`) ausführen oder die Node.js-CLI über `npx` verwenden. Das Bash-Skript läuft unter Linux, macOS und Windows (über WSL oder Git Bash); die `npx`-CLI läuft ebenfalls unter Linux, macOS und Windows, auch in nativem PowerShell. Die manuelle PowerShell-Anleitung für Windows steht weiter unten.

### npx (Node.js 18+)

Die `npx`-CLI akzeptiert dieselben Optionen wie `install.sh`:

```bash
npx --yes github:Zwitschi/arc42-skills --target /path/to/project --agent all
```

Nach der Veröffentlichung des Pakets auf npm funktioniert auch die kürzere Form:

```bash
npx arc42-skills --target /path/to/project --agent all
```

Für eine Installation auf Benutzerebene lässt du `--target` weg und ergänzt `--scope user` (z. B. `npx --yes github:Zwitschi/arc42-skills --scope user --agent openclaw`).

### Linux

```bash
cd /path/to/arc42-skills
./install.sh --target /path/to/project --agent all
```

Unterstützte `--agent`-Werte: `claude`, `codex`, `pi`, `openclaw`, `cursor`, `copilot`, `windsurf`, `gemini`, `generic`, `all`.

Optionen (identisch für `install.sh` und die `npx`-CLI):

- `--target <dir>` — Projektverzeichnis (erforderlich bei `--scope project`; bei `--scope user` nicht nötig). Relative Pfade und `~` werden aus der aktuellen Shell aufgelöst.
- `--agent <id|all>` — ein Agent oder alle (Standard `all`).
- `--scope project|user` — Installation im Projekt (Standard) oder in der Benutzerkonfiguration (`~/.claude/skills`, `~/.agents/skills`, `~/.pi/agent/skills`, `~/.gemini/skills`, `~/.cursor/skills`). `copilot` und `windsurf` haben keinen standardmäßigen Skill-Ordner auf Benutzerebene; das Installationsskript meldet dies und überspringt sie, verwende für diese Agenten also `--scope project`. Für eine Installation auf Benutzerebene lässt du `--target` weg, z. B. `./install.sh --scope user --agent openclaw`.
- `--force` — bestehende Dateien überschreiben (Standard: überspringen).

Beide Installationswege schreiben nur innerhalb des Zielprojekts (oder der genannten Benutzer-Skill-Ordner). Sie überschreiben niemals ein vorhandenes Architekturdokument.

### Windows

**Option 1 — WSL oder Git Bash** (empfohlen, führt dasselbe Skript aus):

```bash
# WSL
cd /mnt/c/path/to/arc42-skills
./install.sh --target /mnt/c/path/to/project --agent all

# Git Bash
cd /c/path/to/arc42-skills
./install.sh --target /c/path/to/project --agent claude
```

Falls das Skript nicht ausführbar ist, rufe es ausdrücklich mit `bash install.sh ...` auf. Administratorrechte sind nicht nötig. Für eine Installation auf Benutzerebene in Git Bash oder WSL lässt du `--target` weg und ergänzt `--scope user`, z. B. `./install.sh --scope user --agent openclaw`.

**Option 2 — Windows PowerShell** (native Kopie, kein WSL nötig). Ersetze `C:\path\to\arc42-skills` durch deinen Checkout-Pfad und führe die Befehle im Projektstamm aus:

```powershell
$src = "C:\path\to\arc42-skills"
New-Item -ItemType Directory -Force -Path .claude\skills | Out-Null
Copy-Item -Recurse -Force "$src\skills\*" .claude\skills\
Copy-Item "$src\agents\claude\CLAUDE.md" .\CLAUDE.md
```

Für andere Agenten dasselbe Muster mit den Zielen aus der Tabelle [Manuelle Installation](#manuelle-installation) verwenden — zum Beispiel Codex oder OpenClaw:

```powershell
$src = "C:\path\to\arc42-skills"
New-Item -ItemType Directory -Force -Path .agents\skills | Out-Null
Copy-Item -Recurse -Force "$src\skills\*" .agents\skills\
Copy-Item "$src\agents\codex\AGENTS.md" .\AGENTS.md
```

Für Cursor, Copilot oder Windsurf zusätzlich den Rules-Ordner anlegen und den Adapter kopieren, z. B. `New-Item -ItemType Directory -Force .cursor\rules` und `Copy-Item "$src\agents\cursor\.cursor\rules\arc42-skills.mdc" .cursor\rules\`.

**Option 3 — npx (Node.js 18+)** (natives PowerShell, kein WSL oder Git Bash nötig):

```powershell
npx --yes github:Zwitschi/arc42-skills --target C:\path\to\project --agent all
```

### macOS

macOS liefert Bash 3.2 mit; `install.sh` ist damit kompatibel und braucht keine Homebrew-Pakete:

```bash
cd /path/to/arc42-skills
bash ./install.sh --target ~/projects/my-app --agent all
```

Meldet `./install.sh` `Permission denied` (z. B. nach dem Entpacken eines Archivs), hilft der Aufruf mit `bash` wie oben, ohne Dateirechte zu ändern. Mit `--scope user` installierst du stattdessen in die oben aufgeführten Skill-Ordner auf Benutzerebene. Hat Gatekeeper den Download unter Quarantäne gestellt, entferne sie mit `xattr -d com.apple.quarantine install.sh` oder arbeite aus einem normalen Git-Checkout. Alternativ nutzt du die `npx`-CLI: `npx --yes github:Zwitschi/arc42-skills --target ~/projects/my-app --agent all`.

### Manuelle Installation

| Agent          | Skills nach                                                                          | Adapter nach                      |
| -------------- | ------------------------------------------------------------------------------------ | --------------------------------- |
| Claude Code    | `.claude/skills/`                                                                    | `CLAUDE.md`                       |
| Codex          | `.agents/skills/`                                                                    | `AGENTS.md`                       |
| Pi             | `.pi/skills/` (oder `~/.pi/agent/skills`)                                            | `AGENTS.md`                       |
| OpenClaw       | `.agents/skills/` (oder `~/.agents/skills/`; `~/.openclaw/skills/` als Symlink-Farm) | `AGENTS.md` im Agent-Workspace    |
| Cursor         | `.cursor/skills/`                                                                    | `.cursor/rules/arc42-skills.mdc`  |
| GitHub Copilot | `.github/skills/`                                                                    | `.github/copilot-instructions.md` |
| Windsurf       | `.windsurf/skills/`                                                                  | `.windsurf/rules/arc42-skills.md` |
| Gemini CLI     | `.gemini/skills/` (oder `~/.gemini/skills`)                                          | `GEMINI.md`                       |
| Andere         | `.agents/skills/`                                                                    | `AGENTS.md`                       |

## Dokumentationskonventionen

- Dokumente liegen in `docs/arc42/` (eine Datei pro Kapitel, `01_introduction_and_goals.md` … `12_glossary.md`) oder als einzelne Datei `docs/arc42/arc42.md`. Beide Varianten werden unterstützt.
- Diagramme sind textbasiert und versioniert (`mermaid` als Standard; PlantUML/C4, Structurizr oder draw.io-Export sind zulässig). Jedes Diagramm liegt in `docs/arc42/diagrams/` und wird aus dem Kapitel verlinkt, nie als Bild eingebettet.
- Stabile IDs ermöglichen die Prüfung zwischen Kapiteln:
  - `QG-1`: Qualitätsziele (Kapitel 1.2)
  - `QC-1`: Qualitätsmerkmale/-kategorien (z. B. ISO 25010; Kapitel 1.2 und 10)
  - `QS-1`: Qualitätsszenarien (Kapitel 10.2)
  - `IF-1`: externe Schnittstellen (Kapitel 3)
  - `BB-1`: Bausteine (Kapitel 5)
  - `RS-1`: Laufzeitszenarien (Kapitel 6)
  - `INF-1`: Infrastrukturelemente (Kapitel 7)
  - `CON-1`: übergreifende Konzepte (Kapitel 8)
  - `ADR-1`: Architekturentscheidungen (Kapitel 9)
  - `RISK-1`: Risiken und technische Schulden (Kapitel 11)
- Kapitel in arc42 sind optional; die Skills erfinden keine Inhalte, die Stakeholder nicht geliefert haben. Fehlende Antworten werden als `TBD` mit der offenen Frage vermerkt.

## Credits

Kanonische Struktur:

- arc42-Vorlage: <https://github.com/arc42/arc42-template> (v9.1.3-EN, Nov. 2026)
- TOGAF (The Open Group Architecture Framework): <https://en.wikipedia.org/wiki/TOGAF>
- Solution Architecture: <https://en.wikipedia.org/wiki/Solution_architecture>
- IT-Service-Management: <https://en.wikipedia.org/wiki/IT_service_management>
- arc42-Dokumentation: <https://docs.arc42.org>
- arc42-Qualitätsmodell: <https://quality.arc42.org>

Designreferenzen für die Skills (nur Ideen; kein Text kopiert, Ehre, wem Ehre gebührt):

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

## Lizenz

[CC BY-SA 4.0](LICENSE) © 2026 Georg Sinn <zwitschi82@gmail.com>.
