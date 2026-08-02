# PROJECT_STATUS.md — Website_SoS27

**Stand:** 2026-08-02

---

## 1. Ziel des Projekts

Statische Single-Page-Landingpage für den **oSUMMIT 2027** — den internationalen,
branchenübergreifenden Gipfel zu Nachhaltigkeit × Software, veranstaltet von osapiens.

- **Termin/Ort:** 24.–25. Juli 2027, Rosengarten Congress-Centrum, Mannheim
- **Zweck der Seite:** Marketing/Registrierungsseite (Countdown, Agenda-Teaser,
  Summit-Details, Partnerlogos, Anfahrt, Registrierungs-CTA)
- **Tech-Ansatz:** reines HTML/CSS/Vanilla-JS, kein Framework, kein Build-Step

---

## 2. Bisher umgesetzte Funktionen

Elf nummerierte Seitenabschnitte (siehe `Website_SoS27_Master.md` für Details je Abschnitt):

1. **Navigation** (`#nav`) — Fixed Header, Burger-Icon (3 Linien, kein Rahmen mehr),
   vertikaler Divider, osapiens-Logo; skaliert/verschiebt sich beim Scrollen
   (1.2s ease-out Animation)
2. **Mottosection** (`#motto`) — Vollbild-Bühne mit 4 übereinanderliegenden Bildern
   (`HERO_desktop_05/10/15/20.jpg`), die beim Scrollen nacheinander eingeblendet werden
   (Scroll-Pin über 400px Track, JS-gesteuerte Opacity)
3. **Hero** (`#hero`) — Hintergrundvideo (`HERO_1600x900_LandingPad_III_desktop.mp4`),
   Countdown zum Event, Parallax-Effekt, **Sound-Toggle-Cursor** (signature interaction,
   inzwischen mit SVG-Icons statt Text-Label/Inline-SVG umgesetzt)
4. **Overview** (`#overview`) — Intro-Text + Statistiken
5. **Voices** (`#voices`) — Scroll-gestapelte Zitat-Karten
6. **Agenda-Trailer** (`#agenda`) — Flip-Cards
7. **Summit Details** (`#details`) — Bento-Grid
8. **Highlights** (`#highlights`) — Rückblick 2026 (Editorial-Collage)
9. **Partner** (`#partner`) — Logo-Grid + Marquee
10. **Register-Trailer** (`#register-trailer`) — Aero-Glass CTA-Karte
11. **Map** (`#map`) — Animierte SVG-Reisebögen nach Mannheim
12. **Contact/Footer** (`#contact`) — Slide-Reveal Footer-Bild, Impressum

Alle Bewegungen respektieren `prefers-reduced-motion`; Touch-Geräte haben Fallbacks
(z. B. Mute-Button statt Sound-Cursor).

---

## 3. Wichtige Architektur- und Designentscheidungen

- **Kein Build-Step:** Drei Quelldateien (`index.html`, `css/styles.css`, `js/main.js`)
  werden direkt bearbeitet und im Browser neu geladen — keine Bundler/Compiler.
- **BEM-Namenskonvention** (`block__element--modifier`) in CSS.
- **CSS Custom Properties** für Theme-Tokens (`--bg`, `--text`, `--muted`, `--accent`, …)
  sowie durchgängiges `clamp()` für fluid sizing.
- **Banner-Kommentare** (`Buchstabe · SECTION 0xx · Name`) synchron in HTML/CSS/JS
  gehalten, um Abschnitte über Dateien hinweg wiederzufinden.
- **Ein einziges strict-mode IIFE** in `js/main.js`, gated durch zwei Feature-Checks:
  `reduceMotion` (prefers-reduced-motion) und `isTouch` (Coarse Pointer/kein Hover).
- **Sound-Cursor-Icons:** ursprünglich Inline-SVG + Text-Label, seit 2026-07-31 durch
  echte Icon-Assets ersetzt (`img/navigation --- CTA -- Sound on.svg` /
  `... Sound off.svg`), die je nach Zustand per JS (`src`-Swap) getauscht werden.
- **Assets-Trennung:** Fotos/Videos in `img/`, Vektor-Logos/Platzhalter-SVGs in `assets/`.
- **Lokale Skill-Tools** (`.agents/`, `skills-lock.json`) sind reine Build-/Design-Hilfsmittel
  für die Entwicklung und explizit **nicht Teil der ausgelieferten Website** — via
  `.gitignore` ausgeschlossen.
- **Auto-Commit-Workflow:** Der Git-Verlauf zeigt automatisierte Commits
  ("Auto: site update …", co-authored von Claude) — offenbar ein automatisierter/
  wiederkehrender Speicherprozess während der Bearbeitung.

---

## 4. Geänderte oder neu erstellte Dateien (jüngste Commits)

| Datei | Änderung | Commit |
|---|---|---|
| `index.html` | Hero-Video von `LandingPad_II` auf `LandingPad_III` gewechselt | `f3094e9` (2026-07-31 20:44) |
| `index.html`, `css/styles.css`, `js/main.js` | Sound-Cursor/Fallback-Button von Inline-SVG+Text-Label auf Icon-Assets (`Sound on/off.svg`) umgestellt; Cursor-Größe 78px→96px, Fallback-Button 52px→64px; Rahmen/Border-Styling entfernt | `0cc41f3` (2026-07-31 20:42) |
| `css/styles.css`, `js/main.js` | Kleinere Anpassungen (7/13 Zeilen) | `074c180` (2026-06-30 17:54) |

Zusätzlich im Repo vorhanden, aber (Stand Master-Dokument) noch nicht beschrieben:
- `img/HERO_desktop_17.jpg` — weiteres Bild in der Motto-/Hero-Bildserie (Verwendung noch nicht dokumentiert, ggf. ungenutzt oder Ersatz)
- `img/HERO_1600x900_LandingPad_III_desktop.mp4` — aktuell aktives Hero-Video (ersetzt `..._II_...`)
- `img/navigation --- CTA -- Sound on.svg` / `... Sound off.svg` — neue Icon-Assets für den Sound-Toggle

---

## 5. Bekannte Fehler und offene Punkte

- **`Website_SoS27_Master.md` ist veraltet** (Stand 2026-06-30): beschreibt den
  Sound-Cursor noch mit Inline-SVG + Text-Label statt der aktuellen Icon-Umsetzung,
  und referenziert noch `HERO_1600x900_LandingPad_II_desktop.mp4` statt `..._III_...`.
  Sollte bei nächster Gelegenheit aktualisiert werden.
- **`img/HERO_desktop_17.jpg`** liegt im Repo, wird aber in `index.html` (Stand jetzt)
  nicht referenziert — unklar, ob geplanter Ersatz für eines der vier Motto-Bilder
  oder Altlast.
- Keine automatisierten Tests vorhanden (kein Test-Framework, keine CI-Konfiguration
  im Repo gefunden).
- `CLAUDE.md` ist aktuell leer.

---

## 6. Nächste sinnvolle Schritte

1. `Website_SoS27_Master.md` mit den beiden 07-31-Änderungen (Sound-Icon-Assets,
   Hero-Video III) synchronisieren.
2. Klären, ob `HERO_desktop_17.jpg` verwendet werden soll oder entfernt werden kann.
3. Prüfen, ob `CLAUDE.md` mit projektspezifischen Hinweisen für zukünftige
   Coding-Sessions befüllt werden soll (aktuell leer).
4. Visueller Cross-Browser-/Reduced-Motion-Check nach den Sound-Icon-Änderungen
   (insbesondere Touch-Fallback-Button, da CSS-Border/Background entfernt wurden).

---

## 7. Wichtige Befehle zum Starten, Testen und Bauen

Es gibt **keinen Build-Prozess** und **keine package.json** — die Seite ist rein statisch.

- **Lokal ansehen:** Datei direkt im Browser öffnen oder einen einfachen HTTP-Server
  im Projektstamm starten, z. B.:
  ```bash
  python3 -m http.server 8000
  # dann: http://localhost:8000/index.html
  ```
- **Bearbeiten:** `index.html`, `css/styles.css`, `js/main.js` direkt editieren und
  Browser neu laden (kein Compile-/Bundle-Schritt).
- **Tests/Build:** nicht vorhanden — es existiert kein `package.json`, kein
  Test-Runner und keine CI-Pipeline in diesem Repo.
