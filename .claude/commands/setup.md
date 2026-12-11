---
name: setup
description: Projekt-Setup-Wizard — fragt Grundlagen ab und propagiert sie in alle Config-Dateien. Automatisch bei erster Session im neuen Fork, manuell via /setup.
---

# /setup — Projekt-Setup-Wizard

## Zweck

Bei neuem Fork des Templates ein geführtes Interview mit dem Team (Non-Devs) durchführen und alle Projekt-Grundlagen an den richtigen Stellen im Repo eintragen.

## Regeln für Claude

- **Strikt sequenziell** — eine Frage pro Nachricht, auf Antwort warten
- **Validieren** — bei ungültiger Antwort freundlich nachfragen
- **Keine Dateien schreiben vor Bestätigung** (Schritt 4)
- **Idempotent** — kann wieder laufen, liest vorhandene Werte als Defaults
- **Non-Dev-freundlich** — keine technischen Begriffe ohne Erklärung, Beispiele mitliefern

## Schritt 1 — State prüfen

Lies `config/project.md` und `config/brand.md`.

- **Wenn beide `status: unconfigured`**: starte direkt mit Frage 1 und Begrüßung:
  > "Willkommen! Ich richte dein neues Projekt ein. Ich stelle dir 8 Fragen, danach konfiguriere ich alles automatisch. Los geht's."
- **Wenn `status: configured`**: frag:
  > "Projekt ist bereits konfiguriert (Name: `<current>`). Möchtest du: (a) neu aufsetzen, (b) einzelne Felder ändern, (c) abbrechen?"
  - (a): alle Fragen erneut, aktuelle Werte als Default anbieten
  - (b): frag nach dem Feld, stelle nur diese Frage
  - (c): Wizard beenden

## Schritt 2 — Interview (8 Fragen)

### Frage 1 — Projektname

> "Wie heißt dein Projekt?  
> Beispiele: _Acme Shop_, _Meine Landingpage_, _Kunde XY Relaunch_"

**Validierung**: nicht leer, max 60 Zeichen.

### Frage 2 — Domain

> "Unter welcher Domain läuft das Projekt später?  
> Beispiel: `acme.com` (ohne `https://` oder `www.`). Falls noch unklar: `localhost` eingeben — kannst du später ändern."

**Validierung**: Regex `^([a-z0-9-]+\.)+[a-z]{2,}$` oder `localhost`. Keine Protokolle, keine Pfade.

### Frage 3 — Headline-Font

**3a** — Name:
> "Welche Schrift für Überschriften?  
> Beispiele: `Inter`, `Playfair Display`, `Montserrat`. Wenn du eine eigene Schrift hast: nenn den Namen."

**3b** — Quelle:
> "Ist das eine **Google Font** (kostenlos von fonts.google.com) oder **self-hosted** (Dateien in `/public/fonts/`)?"
>
> - `google` → merken als `google`
> - `local` → Rückfrage: "Wie heißt die Schrift-Datei in `/public/fonts/`? (z.B. `my-font.woff2`)"

**Bei local**: per Glob prüfen, ob Datei existiert. Wenn nein: freundlich hinweisen und pausieren, bis Datei vorhanden (User committet Datei und sagt Bescheid).

### Frage 4 — Body-Font

Gleiches Pattern wie Frage 3 (Name + Quelle + ggf. Datei).

### Frage 5 — Primary Color

> "Primary Color als Hex-Code?  
> Beispiel: `#1a73e8` (das Google-Blau). Finde deine Farbe z.B. auf https://coolors.co."

**Validierung**: Regex `^#[0-9a-fA-F]{6}$`. Kurzschreibung `#abc` akzeptieren und auf 6 Stellen expandieren.

### Frage 6 — Secondary Color

Gleiches Pattern wie Frage 5.

### Frage 7 — Theme-Default

> "Soll die Website standardmäßig im **Light Mode** (hell) oder **Dark Mode** (dunkel) starten?"

**Validierung**: `light` oder `dark`.

### Frage 8 — Scope + Beschreibung

**8a** — Scope:
> "Was für ein Projekt ist das? Optionen:  
> - `software` — Web-App mit Logik und Nutzerkonten  
> - `ecom` — Online-Shop  
> - `website` — klassische Unternehmens-Website  
> - `landingpage` — einzelne Verkaufsseite  
> - `form` — Multistep-Formular / Lead-Funnel  
> - `other` — eigene Beschreibung"

**Validierung**: einer der Werte. Bei `other`: Rückfrage nach kurzer Beschreibung.

**8b** — Beschreibung:
> "In 1–2 Sätzen: Was baust du und für wen?  
> Beispiel: _Eine Landingpage für Kunde XY, die Terminbuchungen für deren Premium-Service generiert._"

Diese Beschreibung landet in `CLAUDE.md` und `CODEX.md` als Kontext für KI-Assistenten.

## Schritt 3 — Hex → HSL konvertieren

Für Primary und Secondary jeweils:

1. Hex → RGB (jeweils 0–255)
2. RGB → HSL (H: 0–360°, S: 0–100 %, L: 0–100 %)
3. Output im Tailwind/shadcn-Format: `"<H> <S>% <L>%"` (Leerzeichen-getrennt, ohne Kommas)
   - Beispiel: `#1a73e8` → `214 82% 51%`

**Algorithmus** (inline rechnen):

```
r = int(hex[1:3], 16) / 255
g = int(hex[3:5], 16) / 255
b = int(hex[5:7], 16) / 255
max_c = max(r, g, b); min_c = min(r, g, b); d = max_c - min_c
L = (max_c + min_c) / 2
S = 0 if d == 0 else d / (1 - |2*L - 1|)
if d == 0: H = 0
elif max_c == r: H = 60 * (((g - b) / d) mod 6)
elif max_c == g: H = 60 * ((b - r) / d + 2)
else:            H = 60 * ((r - g) / d + 4)
```

Runde H auf ganze Zahl, S und L auf eine Nachkommastelle.

Wenn du unsicher bist: nutze `Bash` mit einem Node-One-Liner zur Verifikation:
```bash
node -e 'const h="#1a73e8";const r=parseInt(h.slice(1,3),16)/255,g=parseInt(h.slice(3,5),16)/255,b=parseInt(h.slice(5,7),16)/255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,L=(mx+mn)/2;let H=0,S=d===0?0:d/(1-Math.abs(2*L-1));if(d!==0){if(mx===r)H=60*(((g-b)/d)%6);else if(mx===g)H=60*((b-r)/d+2);else H=60*((r-g)/d+4)}if(H<0)H+=360;console.log(`${Math.round(H)} ${(S*100).toFixed(1)}% ${(L*100).toFixed(1)}%`)'
```

## Schritt 4 — Zusammenfassung + Bestätigung

Zeig alle 8 Antworten + berechnete HSL-Werte in einem übersichtlichen Block:

```
📋 Zusammenfassung

1. Projektname: Acme Shop
2. Domain: acme.com
3. Headline-Font: Playfair Display (google)
4. Body-Font: Inter (google)
5. Primary: #1a73e8 → HSL 214 82% 51%
6. Secondary: #f5a524 → HSL 38 91% 55%
7. Theme: light
8. Scope: ecom — "Online-Shop für nachhaltige Schuhe, Zielgruppe 25–40."
```

Dann:
> "Passt alles? (`ja` / `nein, feld X ändern` / `abbrechen`)"

- **ja** → Schritt 5
- **ändern** → nur das eine Feld neu abfragen, dann Zusammenfassung nochmal
- **abbrechen** → Wizard beendet, keine Dateien geschrieben

## Schritt 5 — Propagierung (alle Änderungen auf einmal)

Schreibe in dieser Reihenfolge:

### 5.1 `config/project.md`

```md
---
status: configured
---

# Projekt

## Name

<name>

## Domain

<domain>

## Scope

<scope>

## Beschreibung

<description>
```

### 5.2 `config/brand.md`

```md
---
status: configured
---

# Brand

## Fonts

- **Headline**: <headline-name> — Quelle: <google|local>
- **Body**: <body-name> — Quelle: <google|local>

## Farben

- **Primary**: <hex-primary> (Hex) — HSL: <hsl-primary>
- **Secondary**: <hex-secondary> (Hex) — HSL: <hsl-secondary>

## Theme-Default

<light|dark>
```

### 5.3 `CLAUDE.md` — Projekt-Identität-Block ersetzen

Suche:
```md
## Projekt-Identität

> **TODO beim Template-Fork**: diesen Block durch echte Projekt-Infos ersetzen.

- **Projekt**: _<Name>_
- **Zweck**: _<Was baust du?>_
- **Zielgruppe**: _<Wer nutzt es?>_
- **Status**: _<Prototyp | Beta | Production>_
```

Ersetze mit:
```md
## Projekt-Identität

- **Projekt**: <name>
- **Domain**: <domain>
- **Scope**: <scope>
- **Beschreibung**: <description>
- **Status**: Prototyp
```

### 5.4 `CODEX.md` — falls vorhanden

Prüfe, ob `CODEX.md` einen ähnlichen Identitäts-Block hat. Wenn ja, analog ersetzen. Wenn kein passender Block: überspringen (nicht automatisch neue Blöcke einfügen).

### 5.5 `app/layout.tsx`

Font-Imports abhängig von Quelle:

**Beide Google**:
```tsx
import { <Headline>, <Body> } from "next/font/google";

const fontHeading = <Headline>({
  subsets: ["latin"],
  variable: "--font-family-heading",
  display: "swap",
});

const fontSans = <Body>({
  subsets: ["latin"],
  variable: "--font-family-sans",
  display: "swap",
});
```

**Local** (statt oder zusätzlich):
```tsx
import localFont from "next/font/local";

const fontHeading = localFont({
  src: "../public/fonts/<dateiname>",
  variable: "--font-family-heading",
  display: "swap",
});
```

Bei Google-Fonts mit Leerzeichen im Namen: Unterstrich im Import (`Playfair_Display`).

Die bestehende `JetBrains_Mono`-Konstante bleibt (wir schreiben sie nicht um).

`metadata`-Block anpassen:
```tsx
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "<name>",
    template: "%s | <name>",
  },
  description: "<description>",
  robots: { index: false, follow: false },
};
```

`body`-className:
```tsx
<body className={`${fontHeading.variable} ${fontSans.variable} ${fontMono.variable} font-sans`}>
```

`html`-className bei Dark-Mode-Default:
```tsx
<html lang="de" className="dark" suppressHydrationWarning>
```

### 5.6 `app/globals.css`

Ersetze die Zeilen für `--primary`, `--primary-foreground`, `--secondary`, `--secondary-foreground` in **`:root`** mit den neuen HSL-Werten.

Für `--primary-foreground` und `--secondary-foreground` heuristisch:
- Wenn L (Lightness) des Primary > 50 → Foreground dunkel: `222.2 47.4% 11.2%`
- Sonst → Foreground hell: `210 40% 98%`

Im `.dark`-Block die inversen Werte analog:
- Gleicher H/S, L invertieren (100 − L)

### 5.7 `app/globals.css` — Heading-Font (Tailwind v4, kein `tailwind.config.ts` mehr)

Im Block `@theme inline { … }` direkt unter `--font-mono` ergänzen (ergibt die Utility `font-heading`):
```css
  --font-heading: var(--font-family-heading, ui-serif), serif;
```
`--font-sans` / `--font-mono` bleiben unverändert — sie lesen `--font-family-sans` / `--font-family-mono` aus `app/layout.tsx`.

### 5.8 `package.json`

- `name`: kebab-case-Version des Projektnamens (z.B. "Acme Shop" → "acme-shop"). Auf Lowercase, ASCII-only, keine Umlaute.
- `description`: user-gegebene Beschreibung

### 5.9 `.env.local.example` — anlegen/ergänzen

Wenn Datei fehlt, anlegen mit:
```
# Site-URL für Next.js metadata
NEXT_PUBLIC_SITE_URL=https://<domain>
```

Wenn Datei existiert: Zeile ergänzen, falls nicht vorhanden. Keine bestehenden Zeilen überschreiben.

## Schritt 6 — Abschluss

Zeig dem User:

```
✅ Setup abgeschlossen.

Geänderte Dateien:
- config/project.md
- config/brand.md
- CLAUDE.md
- app/layout.tsx
- app/globals.css
- package.json
- .env.local.example

Nächste Schritte:
1. pnpm install && pnpm dev — Dev-Server starten und Look prüfen
2. Fonts prüfen (Google: sollte automatisch laden / local: Dateien in /public/fonts/ vorhanden?)
3. Wenn alles passt: git add . && git commit -m "chore: initial project setup via wizard"
```

**Kein automatischer Commit** — User entscheidet.

## Fehlerfälle

- **Self-hosted Font fehlt**: pausieren, User-Input abwarten ("Sag Bescheid, sobald die Datei in `/public/fonts/` liegt")
- **Hex ungültig**: freundlich nachfragen mit Beispiel
- **Domain ungültig**: Hinweis auf korrektes Format, neu abfragen
- **User bricht ab**: keine Dateien ändern, mit "Alles klar, kein Setup durchgeführt." bestätigen

## Nach erfolgreichem Lauf

Durch das `status: configured` in `config/project.md` triggert der SessionStart-Gate (`setup-gate.sh`) den Wizard nicht mehr automatisch. `/setup` manuell ist weiterhin möglich (für Änderungen).
