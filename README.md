# Webseite Förderverein Kindergarten Maßweiler e.V.

Eine schnelle, werbefreie und DSGVO-freundliche Vereinswebseite: keine Cookies, kein Tracking, keine Google-Fonts.
Gebaut mit [Eleventy](https://www.11ty.dev/), kostenlos gehostet über **GitHub Pages**.

## Funktionen

| Seite | Inhalt |
|---|---|
| **Start** | Begrüßung, was der Verein tut, die nächsten 3 Termine, neueste Beiträge, Aufruf zum Mitmachen |
| **Über uns** | Vorstellung, Ziele, Vorstand mit (optional) Fotos |
| **Was wir fördern** | Förderbereiche und wie über Anschaffungen entschieden wird |
| **Termine** | Kommende Termine; vergangene verschwinden automatisch (aufklappbares Archiv) |
| **Aktuelles** | Neuigkeiten und Rückblicke, mit Seitenumbruch ab 9 Beiträgen |
| **Mitglied werden** | Vorteile, Beitrag, 3 Schritte, häufige Fragen |
| **Beitrittserklärung** | Druckfertiges Formular inkl. SEPA-Lastschriftmandat |
| **Spenden** | Bankverbindung mit „IBAN kopieren“-Knopf, Infos zur Zuwendungsbestätigung, optional PayPal |
| **Kontakt** | Formular, das das eigene E-Mail-Programm öffnet (es werden keine Daten auf Servern gespeichert) |
| **Satzung & Downloads**, **Impressum**, **Datenschutz** | Gesetzlich vorgeschriebene Seiten |

Die Seite ist für Handys optimiert, barrierearm (Tastatur, Screenreader) und wird täglich automatisch neu gebaut.

---

## 1. Erst einmal: Platzhalter ausfüllen

Alle Vereinsdaten stehen an **einer Stelle**: `src/_data/verein.json`.
Alles in `[eckigen Klammern]` ersetzen (Adresse, E-Mail, Vorstand, Registernummer, IBAN, Gläubiger-ID, Beitrag …).
Solange ein Platzhalter nicht ausgefüllt ist, wird er auf der Webseite **gelb markiert**, damit nichts übersehen wird.

Außerdem:
- **Beispiel-Termine/Beiträge**: Alles mit `beispiel: true` ist ausgedacht und hat ein gelbes „Beispiel“-Etikett. Ersetzen oder löschen.
- **Satzung**: als PDF unter `src/assets/downloads/satzung.pdf` hochladen.
- **Datenschutz**: unter Punkt 3 den Hosting-Anbieter eintragen.
- **Vorstandsfotos** (optional): Bild nach `src/assets/img/` hochladen und in `verein.json` bei `"foto"` eintragen, z.&nbsp;B. `"/assets/img/vorstand-anna.jpg"`.

> Impressum und Datenschutzerklärung sind sorgfältige Vorlagen, aber keine Rechtsberatung. Bitte einmal prüfen lassen, z.&nbsp;B. über den Landessportbund oder ein Vereinsberatungsangebot.

## 2. Inhalte pflegen (ohne Programmierkenntnisse)

Alles geht direkt im Browser auf github.com: Datei öffnen → Stift-Symbol → ändern → „Commit changes“.
Nach etwa 1 Minute ist die Änderung live.

### Neuen Termin anlegen
Im Ordner `src/termine/` → „Add file“ → „Create new file“, Name z.&nbsp;B. `2027-05-08-flohmarkt.md`:

```markdown
---
title: Kinderflohmarkt
date: 2027-05-08
uhrzeit: 10:00 – 13:00 Uhr
ort: Kindergarten Maßweiler
---
Kurze Beschreibung des Termins.
```

### Neuen Beitrag unter „Aktuelles“ schreiben
Im Ordner `src/aktuelles/` neue Datei, z.&nbsp;B. `2027-05-10-flohmarkt-rueckblick.md`:

```markdown
---
title: Toller Erfolg beim Flohmarkt
date: 2027-05-10
teaser: Ein Satz, der auf der Startseite als Vorschau erscheint.
bild: /assets/img/flohmarkt.jpg
---
Hier steht der Text. **Fett**, *kursiv*, Listen mit „- “ am Zeilenanfang,
und Links so: [Kontakt](/kontakt/).
```

Bilder vorher nach `src/assets/img/` hochladen (am besten verkleinert, unter 500 KB).
**Wichtig:** Fotos, auf denen Kinder erkennbar sind, nur mit schriftlicher Einwilligung der Eltern!

## 3. Veröffentlichen mit GitHub Pages (einmalig)

1. Auf github.com ein neues Repository anlegen, z.&nbsp;B. `foerderverein-kita-massweiler`.
2. Diesen Ordner hochladen:
   ```bash
   git remote add origin https://github.com/<BENUTZERNAME>/foerderverein-kita-massweiler.git
   git push -u origin main
   ```
3. Im Repository: **Settings → Pages → Source: „GitHub Actions“**.
4. Nach etwa 1 Minute ist die Seite unter `https://<BENUTZERNAME>.github.io/foerderverein-kita-massweiler/` erreichbar.

## 4. Eigene Domain verbinden

1. Domain kaufen, z.&nbsp;B. `foerderverein-kita-massweiler.de`. Am besten bei einem Anbieter, der auch E-Mail-Postfächer bietet (für `info@…`).
2. Datei `src/CNAME` anlegen, darin nur eine Zeile: `www.foerderverein-kita-massweiler.de`
3. Beim Domain-Anbieter folgende DNS-Einträge setzen:
   - `www` → **CNAME** → `<BENUTZERNAME>.github.io`
   - `@` (ohne www) → **A**-Einträge: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
4. GitHub → Settings → Pages → „Custom domain“ eintragen und **„Enforce HTTPS“** aktivieren.
5. In `src/_data/site.json` die `url` anpassen, in `verein.json` die neue E-Mail-Adresse eintragen.

## Lokal entwickeln (optional)

```bash
npm install
npm start        # Vorschau unter http://localhost:8080
```
