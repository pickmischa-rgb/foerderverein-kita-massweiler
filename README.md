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
| **Admin-Bereich** | Inhalte pflegen ohne Technikkenntnisse (siehe unten) |
| **Kontakt** | Formular, das das eigene E-Mail-Programm öffnet (es werden keine Daten auf Servern gespeichert) |
| **Satzung & Downloads**, **Impressum**, **Datenschutz** | Gesetzlich vorgeschriebene Seiten |

Die Seite ist für Handys optimiert, barrierearm (Tastatur, Screenreader) und wird täglich automatisch neu gebaut.

---

## 1. Erst einmal: Platzhalter ausfüllen

Alle Vereinsdaten stehen an **einer Stelle**: im Admin-Bereich unter „Vereinsdaten, Vorstand & Bank“ (Datei `src/_data/verein.json`).
Alles in `[eckigen Klammern]` ersetzen (Adresse, E-Mail, Vorstand, Registernummer, IBAN, Gläubiger-ID, Beitrag …).
Solange ein Platzhalter nicht ausgefüllt ist, wird er auf der Webseite **gelb markiert**, damit nichts übersehen wird.

Außerdem:
- **Beispiel-Termine/Beiträge**: Alles mit `beispiel: true` ist ausgedacht und hat ein gelbes „Beispiel“-Etikett. Ersetzen oder löschen.
- **Satzung**: im Admin-Bereich unter „Vereinsdaten“ als PDF hochladen.
- **Datenschutz**: unter Punkt 3 den Hosting-Anbieter eintragen.
- **Vorstandsfotos** (optional): im Admin-Bereich beim jeweiligen Vorstandsmitglied hochladen.

> Impressum und Datenschutzerklärung sind sorgfältige Vorlagen, aber keine Rechtsberatung. Bitte einmal prüfen lassen, z.&nbsp;B. über den Landessportbund oder ein Vereinsberatungsangebot.

## 2. Inhalte pflegen – der Admin-Bereich

Die Inhalte werden über **Pages CMS** gepflegt: eine kostenlose Redaktionsoberfläche im Browser.
**Redakteurinnen und Redakteure brauchen kein GitHub-Konto.** Sie werden per E-Mail eingeladen.

Einstieg: **https://app.pagescms.org** (oder unten auf der Webseite der Link „Admin“).

| Bereich | Was man dort tut |
|---|---|
| **Aktuelles (News)** | Neuigkeiten schreiben, mit Titelbild und Bildern im Text |
| **Termine** | Veranstaltungen anlegen; vergangene verschwinden automatisch von der Seite |
| **Seite: Über uns** | Einleitung, Text, Ziele und die Hinweisbox (der Vorstand kommt automatisch aus den Vereinsdaten) |
| **Seite: Was wir fördern** | Einleitung, Förderbereiche (Kacheln mit Emoji-Symbol: hinzufügen, ändern, löschen, umsortieren) und Text darunter |
| **Vereinsdaten, Vorstand & Bank** | Adresse, E-Mail, Vorstand (mit Fotos), Beitrag, IBAN, Satzung (PDF) usw. |
| **Medien** | Bilder und PDF-Dokumente hochladen und verwalten |

Nach dem Speichern ist die Änderung nach 1–2 Minuten online.

### Einmalige Einrichtung (macht der Besitzer des GitHub-Kontos)
1. Auf https://app.pagescms.org mit GitHub anmelden.
2. Die **Pages CMS GitHub App** für das Repository `foerderverein-kita-massweiler` installieren (wird beim ersten Öffnen angeboten).
3. Projekt öffnen → **Collaborators** → **Invite collaborator** → E-Mail-Adresse eintragen.
   Die eingeladene Person bekommt eine E-Mail mit Link und meldet sich mit genau dieser Adresse an.

### Übergabe an neue Vorstände
Neue Person einladen, alte Person unter „Collaborators“ entfernen. Fertig.
Den GitHub-Besitz selbst kann man später bei Bedarf in eine GitHub-Organisation des Vereins verschieben
(Repository → Settings → „Transfer ownership“), damit die Seite nicht an einem Privatkonto hängt.

**Wichtig:** Fotos, auf denen Kinder erkennbar sind, nur mit schriftlicher Einwilligung der Eltern veröffentlichen!

### Für Technikinteressierte
Inhalte liegen als Textdateien im Repository (`src/aktuelles/`, `src/termine/`, `src/_data/verein.json`)
und können auch direkt auf github.com bearbeitet werden. Die Felder des Admin-Bereichs sind in `.pages.yml` definiert.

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
