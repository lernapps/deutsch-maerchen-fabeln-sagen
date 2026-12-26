---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Märchen, Fabeln, Sagen“ (Deutsch, Muttersprache), Bauauftrag lernapps/apps#1490 (E15 im Überblick
lernapps/apps#488). Format 2, Einheiten-App `subject: deutsch`. Nur Deutsch. Keine Klassenstufe in Titeln und Texten
(Regeln des Epics #488, Nachtrag 1).

## Curriculum

- Richtstufe 5-6 (Gymnasium, Deutsch als Muttersprache). Orientierung: Lernlandkarte Deutsch
  (`https://lernapps.net/apps/map/deutsch.json`) und die Lehrplan-Recherche `.vibe/research-deutsch.md` in
  lernapps/apps (KMK-Bildungsstandards 4.4 „epische Kleinformen“, 4.2 „produktive Schreibformen“; Lehrpläne mit
  Märchen Jg. 5, Fabel und Sage Jg. 5/6, Erzählen nach literarischen Mustern Jg. 6). Die Karte gibt die Reihenfolge.
- Kein eigenes Material des Creators; der Bauauftrag #1490 ist die Vorgabe.

## Competencies

Kapitel 1–3 Strang `texte-medien`, Kapitel 4 Strang `schreiben`. Jede Seite übt Bausteine eines Strangs.

1. Kapitel `maerchen` – `maerchen`: „Ich kann typische Merkmale von Märchen nennen und an einem Märchen zeigen.“
   Seiten: `das-brauchst-du` (recap `deutsch/handlung-erschliessen`), `steckbrief-maerchen`, `figuren-im-maerchen`,
   `ein-maerchen-lesen`.
2. Kapitel `sage` – `sage`: „Ich kann Merkmale einer Sage nennen und sie von einem Märchen unterscheiden.“
   Seiten: `steckbrief-sage`, `maerchen-oder-sage`, `zwei-riesen`.
3. Kapitel `fabel` – `fabel`: „Ich kann Merkmale einer Fabel nennen und ihre Lehre formulieren.“
   Seiten: `steckbrief-fabel`, `handlungstreppe`, `die-lehre`. Kapitel 3 verweist für „Handlung erschließen“ auf die
   Wiederholung in Kapitel 1 (keine zweite Wiederholungsseite).
4. Kapitel `nach-muster-schreiben` – `nach-textmuster-schreiben`: „Ich kann nach dem Muster einer Fabel oder
   Lügengeschichte selbst eine Geschichte schreiben.“ Seiten: `das-brauchst-du` (recap
   `deutsch/erzaehlung-aufbauen`), `luegengeschichte`, `vorlage-aendern`, `eigene-geschichte`.

Die Übungs-`id`s je Seite stehen in den Seitendateien; jede Übungs-`id` beginnt mit dem Kürzel der Seite.

## Content structure

Nach Nachtrag 7 der Regeln des Epics #488:

- Erster Block jeder Seite ist ein Absatz (vor dem Einstieg), der an die vorige Seite anschließt und an einer Lage aus
  dem Leben des Kindes sagt, wozu es das lernt. Nie „Hier lernst du …“.
- `einstieg`: ein Fund, an dem das Kind selbst etwas bemerkt (zwei Texte vergleichen, zwei Figuren, eine seltsame
  Stelle), mit einer Aufgabe. Keine Definition.
- Dann eine zusammenhängende Erklärung im Fließtext, die genau diesen Fund erklärt. Keine „Merke“-Boxen; die
  Steckbrief-Anzeige ist die einzige Liste der Felder. `definition` nur für ein neues Fachwort.
- `uebung`: mindestens vier Übungen, davon mindestens eine eingebaute Frage; höchstens drei Viertel Auswahlaufgaben.
  Ein Schlusssatz sagt, was als Nächstes kommt.
- Offene Aufgabe am Kapitelende: Lage mit Adressat und Material (`material` mit `type: text`, ausgedachte Texte als
  ausgedacht gekennzeichnet, mit echtem Ort ausdrücklich „keine überlieferte Sage“), Transfer statt Wiederholung,
  drei bis vier inhaltliche Checklisten-Punkte am abgedruckten Material, Musterlösung erfüllt genau diese.
- Höchstens 350 Wörter Lesetext und 350 Wörter in Aufgaben je Seite; ein Lesetext (annotierter Text) höchstens 600
  Wörter.
- Jede Seite hat `scope` (die App hat eine offene Aufgabe): was die Seite lehrt, damit der Tutor nur danach urteilt.
- Wiederholungsseiten (`das-brauchst-du`) sind kurz, nennen den Baustein mit seinem Ich-Satz und haben keine neue
  Sache.
- Keine Rahmengeschichte, keine Figuren, die durch die App führen (Bauauftrag).
- Der Steckbrief wächst: Märchen (Kap. 1), Märchen und Sage nebeneinander (Kap. 2), Fabel (Kap. 3), Fabel oder
  Lügengeschichte als Bauplan (Kap. 4).

## Terminology

- Kinder werden mit „du“ angesprochen. Einfache Sprache: kurze Sätze, ein Gedanke je Satz.
- Begriffe (überall gleich): Steckbrief, Merkmal, Feld, Textstelle, Gattung (erst ab Kap. 2 erklärt, sonst
  „Textart“ vermeiden), Märchen, Sage, Fabel, Lügengeschichte, Lehre, Handlungstreppe, Stufe, Erzählkurve,
  Einleitung, Spannungsaufbau, Höhepunkt, Schluss, Schreibfahrplan, Station, Held/Heldin, Gegenspieler, Helfer.
- Fachwörter beim ersten Auftreten erklären und als `definition` ins Glossar: Märchen, Sage, Fabel, Lügengeschichte,
  Lehre, Merkmal, Steckbrief, Gattung, Höhepunkt.
- Rechtschreibung nach dem Amtlichen Regelwerk; gemeinfreie Texte in angepasster Schreibung, Wortlaut unverändert,
  mit Hinweis „Rechtschreibung angepasst“.
- Merkmal-`id`s des Steckbriefs (gleiche `id` = dieselbe Frage, Wert je Gattung eigen): `anfang-schluss`,
  `ort-zeit`, `figuren`, `wunderbares`, `zahlen`, `wahrheit`, `handlung`, `lehre`, `erzaehler`, `uebertreibung`,
  `anfang`. Bedeutung je `id` in `src/data/steckbriefe.yaml`. Merksätze sagen „oft“ oder „meist“, wo ein Merkmal nicht
  immer gilt.

## Exercise patterns

Komponenten in `src/components/` (Herkunft im Dateikopf; K-05, K-06, K-07, K-01 zuerst hier gebaut, K-16 nur gewickelt):
`Steckbrief` (+ `SteckbriefAnzeige`), `Figurenkarte`, `Handlungstreppe` (+ `HandlungstreppeAnzeige`), `Erzaehlkurve`,
`Schreibfahrplan` (+ `SchreibfahrplanAnzeige`), `TextReader`, `MarkingExercise`; Hilfsmodul `Zufall.ts`. Eine Anzeige ist
immer eine eigene Komponente, weil jede Komponente, die `answer` meldet, eine Übung ist. Alle Texte für Kinder kommen
über Props (auch die Rückmeldungen als Vorlagen mit Platzhaltern), die Daten als `{ data: <name> }` aus `src/data/`.
Die Aufgabe trägt, was `check` braucht (`richtig` je Karte). `examples` einer generierten Komponente hängen an der
Aufgabe für Startwert 1: Nach jeder Änderung am Vorrat neu berechnen (Lösung = accepted, falsche Antwort = rejected).

- **Textstelle → Merkmal:** Komponente `Steckbrief`, Modus `stelle-merkmal`, generiert aus dem Vorrat in
  `src/data/steckbriefe.yaml` (Gattung fest je Block, Karten wechseln mit der Aufgabennummer). Dazu als Pflichtübung
  eine `matching`-Frage (Textstelle → Frage des Feldes).
- **Merkmal → Gattung:** `Steckbrief`, Modus `merkmal-gattung` (zwei Gattungen und „beide“); dazu `true-false` mit
  Begründung im `explanation`. Die Rückmeldung zeigt `{unterschied}` der Karte: Er nennt das Signal und stellt die
  Probe-Frage („Gibt es diesen Ort wirklich? Welche Textart nennt echte Orte?“), sagt aber nicht, wohin die Karte gehört.
- **Figuren:** Rollen im Märchen als `matching` (Figur → Held/Gegenspieler/Helfer); `Figurenkarte` Modus `felder`
  (Textstellen → Aussehen, Eigenschaften, Wünsche, Beziehungen) und `eigenschaft` (Tier der Fabel → Eigenschaft),
  Daten `src/data/figuren.yaml`.
- **Handlungstreppe mit Lehre:** `Handlungstreppe` Modus `lehre` auf festen Fabeln aus `src/data/fabeln.yaml`
  (Stufen Ausgangslage, Aktion, Reaktion, Ergebnis; drei Lehren); dazu `ordering` und `single-choice` (Lehre), jede
  falsche Lehre mit der Stelle, die ihr widerspricht. Falsche Lehren klingen klug (ein Rat, der einer Stelle
  widerspricht oder nur eine Einzelheit trifft), nie wie ein Scherz. Stufen nur an Fabeln mit klarer Rede und
  Gegenrede üben (Fuchs und Rabe, Wolf und Kranich); „Die Taube und die Ameise“ nur für die Lehre.
- **Eigenschaften (Fabel):** `Figurenkarte` Modus `eigenschaft`; die Ablenker kommen aus dem typischen Fehler: das Lob
  wörtlich nehmen („freundlich“), Aussehen oder Tempo statt Eigenschaft („klein“, „langsam“, „müde“). Der Erklärtext
  nennt nicht alle Lösungen.
- **Belegen im ganzen Text:** `TextReader` zum Lesen, `MarkingExercise` (Plattform, `markingExercise`) mit Zitaten
  (`passages`); fest. Passagen so kurz wie das Signal, `share` je Aufgabe 0.2 bis 0.5, damit die kürzeste sinnvolle
  Markierung („Es war einmal“, „Haslach“) und die ganze Wendung beide gelten; in `examples` beide aufnehmen. Eine
  Aufgabe fragt nach genau den Stellen, die als Passagen hinterlegt sind („Markiere, was dann geschieht“), nie nach
  „den beiden Stellen“, wenn der Text mehr hat.
- **Auswahlfragen:** die richtige Option an wechselnden Plätzen und nicht die längste (die Runtime mischt nicht).
- **Offene Aufgaben (Stand):** Märchen: Jonas hält „Der süße Brei“ für kein Märchen; Sage: Mara will den
  ausgedachten „Zwerg am Rhein“ zu den Märchen legen; Fabel: Lehre zu „Die Krähe und der Krug“ statt Toms Vorschlag;
  Vorlage ändern: Fabel mit Möwe, Fisch und Katze; letzte Seite: unglaublichste Ausrede fürs Zuspätkommen.
- **Rollen:** Etiketten neutral („Held oder Heldin“, „Gegenspieler oder Gegenspielerin“, „Helfer oder Helferin“).
- **Fabel auf der Erzählkurve:** Der Höhepunkt ist die Pointe (Fuchs und Rabe: der Käse fällt); geübt wird an „Der Wolf
  und der Kranich“, nicht an der Fabel, die der Text vormacht.
- **Markierpassagen:** die naheliegende kurze Antwort muss gelten (`share` 0.15 bis 0.4, je länger die Passage, desto
  kleiner); jede kurze Antwort als `accepted` aufnehmen. Kein Satz davor nennt die gesuchte Stelle.
- **Planen mit Stichworten** (`va-planen`) steht auf der Seite `eigene-geschichte`, nicht bei `vorlage-aendern`.
- **Karten der Lügengeschichte:** je Feld genügend eindeutige Karten (Test `Steckbrief.test.ts`), sonst lieber den Text
  der Karte ändern als ein zweites Feld zulassen.
- **Schreiben:** `Erzaehlkurve` (`legen`, `planen`, Daten `src/data/erzaehlkurven.yaml` und `erzaehlplaene.yaml`;
  in `planen` stehen die Stichworte in der Reihenfolge der Geschichte, ein Plan, der rückwärts läuft, gilt nicht und
  bekommt `falschPlanFolge`; ab vier Stichworten müssen alle vier Teile der Kurve belegt sein), `Schreibfahrplan`
  (`anzeigen`, `zuordnen`, Daten `src/data/schreibformen.yaml`), `open-task` mit 2–5 Punkten aus dem Steckbrief, jeder
  mit `source` auf die Seite des Merkmals.
- Rückmeldung sagt immer, warum, verrät aber die Lösung nicht (Regel im README der Konzepte): Sie nennt die gewählte
  Frage oder Zone und das Signalwort (`{gewaehlt}`, `{signal}`) und stellt die Probe-Fragen; welche Stufe aus welcher
  folgt; die Stelle, die der Lehre widerspricht. Die Lösung zeigt „Lösung zeigen“. Eine Auswahl wird mit Rahmen
  markiert, nie mit „✓“.

## Figures

- Keine Bilder außer den Komponenten (Steckbrief, Karten, Treppe, Kurve als SVG der Komponente, `aria-hidden`). Gattungen tragen Name, Rahmenmuster und Zeichen (Märchen ◆, Sage ▲, Fabel ●, Lügengeschichte ■), nie
  nur Farbe. Farben nur aus den Variablen der Runtime.

## Sources

- Lernlandkarte Deutsch; Bauauftrag #1490; Überblick #488 und seine Regeln; Konzepte K-01, K-05, K-06, K-07, K-16
  (Branch `konzepte/deutsch` von lernapps/app-templates, `docs/konzepte/`).
- Texte, gemeinfrei, in `src/texts/*.md` mit `source` und `licence: gemeinfrei`, Wortlaut unverändert, Rechtschreibung
  und Zeichensetzung angepasst: `der-suesse-brei` (Grimm, Kinder- und Hausmärchen, Ausgabe letzter Hand 1857, Nr. 103),
  `das-riesen-spielzeug` (Grimm, Deutsche Sagen, Band 1, 1816, Nr. 17). Quelle: Wikisource, Ausgabe genannt.
- Für die App geschrieben, gekennzeichnet, `licence: CC-BY-4.0`: `das-riesenkind` (Märchen als Gegenstück zur Sage),
  `fuchs-und-storch` (Fabel nach Äsop), `das-pferd-auf-dem-kirchturm` (Nacherzählung nach Bürgers Münchhausen 1786;
  eine gemeinfreie Fassung war beim Bau nicht erreichbar), die Fabeln in `fabeln.yaml` (Fuchs und Rabe, Ameise und
  Grille, Löwe und Maus, Hase und Schildkröte, nach Äsop), „Der Wolf und der Kranich“ und „Die Taube und die Ameise“
  (nach Äsop, direkt auf der Seite `handlungstreppe`), alle Karten und Textstellen in `src/data/`. Keine modernen
  Übersetzungen.
- Sage, Bezug zu Wirklichem: https://de.wikipedia.org/wiki/Sage (in `app.yaml`).
- „Die Krähe und der Krug“ (nach Äsop, für die App nacherzählt, CC BY 4.0) steht im `material` der Seite `die-lehre`.
- Datendateien: `steckbriefe.yaml` (Gattungen und Merkmale), `steckbrief-karten.yaml` (Vorrat; `art: merkmal` nur für den
  Vergleich, nur Karten mit `unterschied` kommen in den Vergleich), `figuren.yaml`, `fabeln.yaml`, `erzaehlkurven.yaml`,
  `erzaehlplaene.yaml`, `schreibformen.yaml`.

## Adding a chapter or round

1. Baustein auf der Karte finden (`deutsch.json`), Strang prüfen; nichts an der Karte ändern.
2. Neue Gattung als Datensatz in `src/data/steckbriefe.yaml` (vorhandene Merkmal-`id`s wiederverwenden, neue nur
   ergänzen), Karten in den Vorrat.
3. Kapitelordner mit `chapter.yaml`, Seiten nach dem Muster `src/maerchen/steckbrief-maerchen.yaml`, in `app.yaml`
   eintragen.
4. Texte in `src/texts/` mit Quelle und Lizenz.
5. 1 bis 3 ihrer Übungen in `selfAssessment` des Kapitels aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
6. `npx --no -- lernapps check`, dann Commit.

## Rules learned from mistakes

- „Ungewöhnlich“ ist nicht „wunderbar“: Ein Haus aus Brot oder ein riesiger Kuchen ist kein Zauber (Fachprüfung der Musterseite).
- Jede Karte muss genau zu den Feldern passen, die sie nennt; eine Stelle mit Figur und Zahl nennt beide Felder.
- Karten sind keine Grimm-Zitate, wenn sie nicht wörtlich stimmen: als „für die App geschrieben“ kennzeichnen.
- Im Zitat stehen halbe Anführungszeichen (‚…‘), § 94 des Regelwerks.
- Texte mit Komma oder Fragezeichen in YAML-Flussschreibweise (`{ … }`) immer in Anführungszeichen setzen.

- „Hase und Igel“ ist keine Fabel nach Äsop, sondern ein Märchen (Grimm KHM 187). Für Fabeln nur Stoffe nach Äsop.
- Fable-Prüfung (Plan 02): Die richtige Option stand überall an erster Stelle; Markierpassagen waren länger als das
  Signal; Aufgaben verrieten die Lösung im Wortlaut („helfen“ → Helfer, Verb der Fahrplankarte → Station, „Zuerst“
  und „Zum Schluss“ auf Kurvenkarten); eine Seite nannte die Textart im Namen des Textes, bevor sie danach fragte.
  Vorlagen mit `{name}` stehen im Nominativ („Wie ist {name}?“).
