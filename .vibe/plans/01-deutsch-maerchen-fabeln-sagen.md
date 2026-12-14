---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { accessible: 1, checks-pass: 3 }
---

# Plan: deutsch-maerchen-fabeln-sagen, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-13. Explore, Plan, Code, Commit.*

## Goal

Die Kinder erkennen an seinen Merkmalen, ob ein Text ein Märchen, eine Sage oder eine Fabel ist, und schreiben selbst eine Fabel oder Lügengeschichte nach dem Muster. Werkzeug ist der Gattungs-Steckbrief: Textstellen und Merkmale werden auf seine Felder gelegt, am Ende wird er zum Bauplan.

## Key decisions

- Archetyp `explainer`, Format 2, Einheiten-App `subject: deutsch`: Auftrag in Issue lernapps/apps#1490; Kinder brauchen Erklärung und Texte vor dem Üben, die Karte erlaubt Einheiten-Apps (`explainerFocus: competency`).
- Nur Deutsch, keine Klassenstufe in Titel und Texten (Regeln des Epics #488, Nachtrag 1).
- Gemeinsame Komponenten K-06, K-05, K-07, K-01 baut diese App als erste nach `docs/konzepte/` (Branch `konzepte/deutsch` von lernapps/app-templates); K-16 aus `@lernapps/app-templates` (installiert: 0.43.0), nur dünn gewickelt.
- Texte nur gemeinfrei (Grimm KHM 1857, Grimm Deutsche Sagen 1816/18, Bürger: Münchhausen 1786, Lessing, Luther) oder für die App geschrieben und so gekennzeichnet; keine modernen Übersetzungen.

- `scope` in `app.yaml` und auf jeder Seite: Die App hat offene Aufgaben (Lehre formulieren, eigene Geschichte); der Tutor urteilt nur nach dem Scope.

## Notes

**Fach und Stränge.** Einheiten-App `subject: deutsch` (Karte `deutsch`, `explainerFocus: competency`, Status draft). Kapitel 1–3 Strang `texte-medien`, Kapitel 4 Strang `schreiben`. Jede Seite übt Bausteine eines Strangs.

**Bausteine nach Kapitel (Karte, gelesen am 2026-12-13, alle `practisedBy: []`):**
1. Märchen – `maerchen` (texte-medien, 5-6, Schritt 2, requires `handlung-erschliessen`): „Ich kann typische Merkmale von Märchen nennen und an einem Märchen zeigen.“
2. Sage – `sage` (texte-medien, 5-6, Schritt 3, requires `maerchen`): „Ich kann Merkmale einer Sage nennen und sie von einem Märchen unterscheiden.“
3. Fabel – `fabel` (texte-medien, 5-6, Schritt 2, requires `handlung-erschliessen`): „Ich kann Merkmale einer Fabel nennen und ihre Lehre formulieren.“
4. Nach einem Muster schreiben – `nach-textmuster-schreiben` (schreiben, 5-6, Schritt 4, requires `fabel`, `erzaehlung-aufbauen`): „Ich kann nach dem Muster einer Fabel oder Lügengeschichte selbst eine Geschichte schreiben.“

**Wiederholungen (recap):** `texte-medien/handlung-erschliessen` (E14) vor Kapitel 1 und 3; `schreiben/erzaehlung-aufbauen` (E11) vor Kapitel 4. Beide sind noch von keiner App geübt.

**Didaktik (aus dem Issue):** Steckbrief je Gattung (K-06), der von Kapitel zu Kapitel wächst; Textstellen auf Felder legen (Textstelle → Merkmal), dann Merkmale sortieren (Märchen, Sage, beide). Figurenkarte und Handlungstreppe mit Lehre (K-05), Erzählkurve (K-07) und Schreibfahrplan mit Checkliste „Nach Muster schreiben“ (K-01). Ganze Texte als annotierter Text mit Markierübung (K-16). Zuordnen generiert aus dem Vorrat, Texte fest.

**Übungsmuster (Skill exercise-patterns):** Es gibt keine Referenz für Deutsch als Muttersprache; nächste ist „foreign languages“. Kinder ordnen zu (Textstelle → Merkmal, Merkmal → Gattung), ordnen Schritte (Treppe), wählen die passende Lehre unter plausiblen falschen, markieren Belege im Text und planen einen eigenen Text. Pflichtübung je Seite zusätzlich als Frage oder `generated`.

**Quellen (geöffnet):** Lernlandkarte `https://lernapps.net/apps/map/deutsch.json`; Issue #1490, Überblick #488 mit „Gemeinsame Regeln“; `docs/konzepte/K-01, K-05, K-06, K-07, K-16` und Mockups (Branch `konzepte/deutsch`); README der Vorlage explainer 0.43.0. Noch nicht geöffnet: KMK-Bildungsstandards, `.vibe/research-deutsch.md` in lernapps/apps, Textquellen (Grimm, Bürger, Lessing) – folgen vor dem Plan.


**Seiten (Vorschlag, wird im Plan fest):** je Kapitel eine Wiederholung oder Einstieg, dann 3 Seiten zum selben Baustein: (1) Steckbrief kennenlernen und Textstellen legen, (2) Figuren oder Vergleich oder Treppe, (3) ein ganzer Text mit Markierübung bzw. eigener Text. Ein Baustein darf mehrere Seiten haben (Skill explainer-design, „A large one may take several pages“).

**Wie die Kinder hinkommen, und welcher Fehler abgefangen wird:**
- `maerchen`: legen Textstellen auf die fünf Felder und finden im ganzen Märchen je Feld einen Beleg; Fehler: Märchenformel mit Ort/Zeit verwechselt, Wunderbares übersehen; Rückmeldung zeigt die Frage des Feldes und das Signalwort.
- `sage`: sortieren Merkmale nach Märchen, Sage, beide; Fehler: Übernatürliches allein gilt als Märchen-Beweis; Rückmeldung nennt das Unterscheidungsmerkmal (echter Ort, Zeit, will wahr sein).
- `fabel`: ordnen die Treppe Ausgangslage–Aktion–Reaktion–Ergebnis und wählen die Lehre; Fehler: Lehre aus einem Detail („Käse“) statt aus der Handlung; Rückmeldung nennt die Stelle, die der gewählten Lehre widerspricht.
- `nach-textmuster-schreiben`: füllen den Steckbrief als Bauplan, legen Abschnitte auf die Erzählkurve, ordnen Schreibschritte dem Fahrplan zu, prüfen den eigenen Text mit der Checkliste; Fehler: leeres Feld im Plan, Übertreibung ohne Steigerung; Rückmeldung zeigt das leere Feld und seine Frage.

**Umfang:** drin: Märchen, Sage, Fabel, Lügengeschichte nur als Schreibmuster. Nicht drin: Handlung erschließen, Epik/Lyrik/Dramatik (E14), Aufbau einer Erzählung (E11) nur als Wiederholung, Kurzgeschichte, Ballade, Novelle. Texte: 1–2 ganze Märchen, 1 Sage plus ein Textpaar, 3–4 Fabeln, 1 Lügengeschichte; Vorrat für die Generatoren je Gattung 15–25 Textstellen und Merkmale. Nur Deutsch. Eigene Texte der Kinder prüft die App nicht und speichert sie nicht.

**Textkandidaten (Lizenz noch zu prüfen):** Grimm KHM 1857 „Der süße Brei“, „Frau Holle“; Grimm Deutsche Sagen „Das Riesenspielzeug“ (Burg Nideck), „Der Rattenfänger von Hameln“; Bürger „Münchhausen“ (1786); Fabeln nach Äsop als eigene Nacherzählung (Lessing und Luther gemeinfrei, aber Sprache alt).

**Fachprüfung der ganzen App (Lehrkraft Deutsch, Regelwerk) und was geändert wurde:**
- Grimm-Texte gegen Wikisource geprüft: Wortlaut unverändert. Ergänzt: Quellzeile „Mündlich von einem Förster.“ (Zeugen-Signal der Sage), „Ei, Vater“ (§ 79), Worterklärungen (artig, nämlich, angestiftet, Niederhaslach).
- Widerspruch behoben: „vorzeiten“ war in der Sage als Zeit-Signal gefragt, im Märchen als „irgendwann“. Die Markierübung fragt jetzt die Quellzeile.
- „das Töpfchen findet“ korrigiert (sie bekommt es geschenkt); Feldname überall „Wie fängt es an, wie hört es auf?“.
- Bürger hat Münchhausen 1786 „veröffentlicht und erweitert“, nicht „aufgeschrieben“; Loreley-Karte (Kunstsage) durch den Mäuseturm ersetzt; Fuchs und Rabe „nach Äsop und La Fontaine“ (Käse).
- Verschachtelte Anführungszeichen: Karten mit ‚…‘; Rückmeldungen von Treppe und Kurve setzen den Schritt nicht mehr in „…“.
- Mehrdeutige Karten: zweites Feld ergänzt oder Text umgeschrieben (u. a. Wassermann, Riesen, Hufspuren, Schnecke mit Lehre, Ameise, Ich-Sätze der Lügengeschichte ohne „ich“, Aschenputtel „Grab“ ersetzt, Fahrplankarten); Karte „Die Geschichte ist nach wenigen Sätzen zu Ende“ entfernt (keine Textstelle).
- Erzählkurve Kirchturm: Anweisung „in der Reihenfolge, in der es geschieht“; Riesenfisch-Schluss ohne zweites Unmögliches; Planen-Lösung folgt der sinnvollen Reihenfolge der Daten.
- Triviale Aufgaben ersetzt: Woran erkennt man Helfer oder Gegenspieler (statt „gut oder böse“), Wolf und Lamm (statt „echte Tiere“), Reaktion in einer Fabel finden, Hameln-Sage mit drei Signalen, Toms Fabel mit falscher Lehre, Pfau-Katze mit vertauschten Rollen.
- Nicht geändert: Komma „armes frommes Mädchen“ (Wortlaut Grimm); Begriffe „Textart“, „Handlungstreppe“, „Erzählkurve“, „Schreibfahrplan“ (Lehrwerk- und Konzeptbegriffe des Epics); planen prüft nach K-07 nur Platz, Höhepunkt, Einleitung und Schluss.

**Lernenden-Prüfung der ganzen App (Kind 5-6) und was geändert wurde** (geprüft auf dem Stand vor der Fachprüfung; „vorzeiten“, Fahrplankarten und „selbst erlebt“ waren schon behoben):
- Begriffe vor ihrer Einführung: Feldnamen der Figurenkarte jetzt im Text; „Übernatürliches“ auf der Sage-Seite erklärt; „Erzählkurve“ und „Spannungsaufbau“ in der Wiederholung zu Kapitel 4 genannt; Fabel-Merksatz ohne „Ausgangslage, Aktion …“ (kommt erst auf der Treppe); Tier-Eigenschaften (Grille, Hase, Schildkröte) im Text; im Modus eigenschaft ist das gelehrte Wort immer unter den Angeboten.
- Schlussformel „so leben sie noch heute“ jetzt im Märchen-Steckbrief; auf „Zwei Riesen“ der Hinweis, dass sie kein Sage-Beweis ist.
- Vergleichskarten ohne Grundlage entfernt („erklärt den Namen“, „Ein Tier spricht“); „Sage endet traurig“ ersetzt.
- „Ein Märchen lesen“: Schluss sagt jetzt, dass „Neue Aufgabe“ die übrigen Felder bringt; „Steigerung“ heißt „Wiederholung“; die Wunderbar-Aufgabe sagt genauer, was zu markieren ist.
- Verweise nennen Kapitel beim Namen, nicht „Kapitel 1/3“; „Wann und wo“ überall gleich.
- „Eine Vorlage ändern“: Satz, der Treppe und Kurve verbindet; Rabe und Pfau „eitel“; beim Planen sagt die Seite, was die App prüft und was nicht.
- Quellzeile der eigenen Texte beginnt groß („Für diese App geschrieben“).
- Nicht geändert, gemeldet an den Orchestrator: Richtig-falsch- und Zuordnungsaufgaben der Runtime sagen nach falscher Antwort nur „Lies noch einmal …“ (Runtime); die Auswahl des KI-Tutors ist bei 360 px etwas zu breit (Runtime); das Intro der App erscheint auf der ersten Seite noch einmal (Runtime); „planen“ prüft die Reihenfolge nicht (K-07).

**Feedback des Creators zur Vorschau (14.12.):**
- Handlungstreppe: „Die Schritte stehen oberhalb einer Treppe, die man noch nicht sehen kann. Auch die Lehre erscheint oberhalb. Vorschlag: Treppe zuerst, dann die Schritte, zuletzt die Moral.“ Umgesetzt, und nach `feedback-applied-everywhere` in allen Karten-Komponenten: erst das Modell (Steckbrief, Figurenkarte, Treppe, Kurve, Fahrplan), darunter die Karten; bei der Treppe die Lehre zuletzt.
- „Welche Lehre passt zur Fabel von der Taube und der Ameise? – wo ist dazu die eigentliche Geschichte?“ Die ganze Fabel steht jetzt als Zitat vor den Fragen zu ihr.
- Die Lehre einer Fabel, Markier-Aufgabe „… was jeder auf den Tisch stellt“: „Das verrät bereits die Lösung.“ Umgesetzt: Die Aufgabe nennt nur noch „Aktion des Fuchses und Reaktion des Storches“. Nach `feedback-applied-everywhere` alle Markier-Aufgaben geprüft; drei in „Ein Märchen lesen“ verrieten die Stelle ebenso und nennen jetzt nur das Merkmal (Zauberei, sich steigernde Aufzählung, erste Ortsangabe). Die übrigen nannten schon nur das Merkmal.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator (für den Creator): 1 K-05-Kern ohne urteil, lehre als optionales Antwortfeld, melden. 2 Rollen als eingebaute Zuordnungsfrage plus Figurenkarte felder. 3 K-06 Steckbrief/anzeigen/Lügengeschichte nur Kap. 4; kein Modus bauplan, stattdessen offene Aufgabe der Runtime (dec-open-task) mit Punkten zum Abhaken aus dem Steckbrief, Steckbrief mit anzeigen daneben. 4 K-07 legen+planen, K-01 modus anzeigen|zuordnen, Plan-Werkzeug als eigener Block. 5 Grimm: Wortlaut bleibt, Schreibung nach Regelwerk, Hinweis. 6 DS Riesenspielzeug + eigenes Märchen, gekennzeichnet; Quelle gemeinfreie Ausgabe nennen. Weiter zum Plan.

### Answers

Der Creator wird hier vom Orchestrator vertreten; die Antworten stehen im Bauauftrag lernapps/apps#1490 und in den Regeln des Epics #488.

- Goal: „Ich erkenne an seinen Merkmalen, ob ein Text ein Märchen, eine Sage oder eine Fabel ist, und schreibe selbst eine Geschichte nach einem solchen Muster.“ (#1490, Leitidee)
- Learners: Deutsch als Muttersprache, Gymnasium, Richtstufe 5-6; vorausgesetzt `handlung-erschliessen` (E14) und `erzaehlung-aufbauen` (E11). (#1490, #488)
- Model and focus: Steckbrief „wie ein Tiersteckbrief im Sachbuch“; Aufgaben generiert, wo zugeordnet wird. (#1490, Didaktik)
- Hurdles: Gattungen verwechseln (Märchen und Sage teilen das Übernatürliche), Lehre aus einem Detail statt aus der ganzen Handlung, Übertreibung ohne Steigerung. (#1490, „Falsche Antwort“)
- Content: von mir geschrieben, Texte gemeinfrei oder für die App geschrieben. (#1490, Regeln 4)
- Amount: 4 Kapitel, 4 Bausteine. (#1490)
- Languages: „Nur Deutsch.“ (Regeln 2)
- Look and feel: fixed by the archetype.
- Terms: Steckbrief, Merkmal, Feld, Textstelle, Lehre, Handlungstreppe, Erzählkurve, Schreibfahrplan, Lügengeschichte. (#1490)
- Finding the app: offen, frage ich beim Eintrag.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Schnitt, Seiten und Felder einverstanden; id-Liste in den Plan; statt Hase und Igel (Grimm KHM 187) Der Hase und die Schildkröte (Äsop); guess-Entscheidungen in Ordnung; Daten in src/data als Props, Texte über Props; Musterseite steckbrief-maerchen: ja.

### Content method

**Gliederung (4 Kapitel, 14 Seiten; jede Seite übt Bausteine eines Strangs):**

| Kapitel | Seite | Baustein | Was die Kinder tun |
|---|---|---|---|
| 1 `maerchen` | `das-brauchst-du` | recap `deutsch/handlung-erschliessen` | Wer handelt, wo, wann, was geschieht, wie endet es – kurz wiederholt |
| | `steckbrief-maerchen` (**Muster**) | `maerchen` | Steckbrief Märchen mit 5 Feldern; Textstellen auf Felder legen |
| | `figuren-im-maerchen` | `maerchen` | Rollen Held, Gegenspieler, Helfer zuordnen; Figurenkarte `felder` |
| | `ein-maerchen-lesen` | `maerchen` | „Der süße Brei“ (Grimm 1857) lesen, je Feld einen Beleg markieren |
| 2 `sage` | `steckbrief-sage` | `sage` | Steckbrief Sage; Textstellen legen |
| | `maerchen-oder-sage` | `sage` | zwei Steckbriefe, Feld „beide“: Merkmale sortieren |
| | `zwei-riesen` | `sage` | „Das Riesenspielzeug“ (Grimm DS) und ein eigenes Riesenmärchen; Signale markieren, begründen |
| 3 `fabel` | `steckbrief-fabel` | `fabel` | Steckbrief Fabel; Tiere und ihre Eigenschaft (Figurenkarte `eigenschaft`) |
| | `handlungstreppe` | `fabel` | Schritte einer Fabel auf die Treppe (Ausgangslage, Aktion, Reaktion, Ergebnis), Lehre wählen |
| | `die-lehre` | `fabel` | ganze Fabel lesen, Lehre markieren, Lehre in eigenem Satz (offene Aufgabe) |
| 4 `nach-muster-schreiben` | `das-brauchst-du` | recap `deutsch/erzaehlung-aufbauen` | Einleitung, Hauptteil mit Höhepunkt, Schluss – kurz |
| | `luegengeschichte` | `nach-textmuster-schreiben` | Steckbrief Lügengeschichte; Münchhausen-Stelle; Abschnitte auf die Erzählkurve |
| | `vorlage-aendern` | `nach-textmuster-schreiben` | Fabel umbauen (andere Tiere, gleiche Lehre); Fabel als steile Kurve; Erzählkurve `planen` |
| | `eigene-geschichte` | `nach-textmuster-schreiben` | Schreibfahrplan `zuordnen`, Steckbrief `anzeigen` als Bauplan, eigener Text als offene Aufgabe mit Punkten aus dem Steckbrief |

Wiederholung `handlung-erschliessen` vor Kapitel 3 nicht als zweite Seite: Die Seite `handlungstreppe` verweist zurück (guess: eine Wiederholungsseite je Baustein reicht).

**Muster je Baustein (Skill exercise-patterns, nächste Referenz „foreign languages“):**
- Zuordnen (erkennen): Komponente `Steckbrief` Modus `stelle-merkmal`, generiert aus dem Vorrat (`src/data/steckbriefe.yaml`); dazu `matching`-Fragen der Runtime als Pflichtübung.
- Abgrenzen (unterscheiden): `Steckbrief` Modus `merkmal-gattung` mit „beide“; dazu `true-false` mit Begründung in der Rückmeldung.
- Ordnen: `Handlungstreppe` Modus `lehre` (feste Fabeln, Schritte gemischt); `ordering`-Frage als Pflichtübung.
- Erklären (Lehre): `single-choice` mit drei klug klingenden Lehren, jede falsche mit der Stelle, die ihr widerspricht.
- Belegen: Markierübung (K-16) auf ganzen Texten, fest.
- Schreiben: `Schreibfahrplan` `zuordnen` (generiert aus dem Kartenvorrat), `Erzaehlkurve` `legen` (Abschnitte aus Vorrat, gemischt), `open-task` mit 2–5 Punkten aus dem Steckbrief, jeder mit Link zur Seite (`source`). Weil es eine offene Aufgabe gibt, bekommt die App `scope` auf jeder Seite.

**Komponenten (`src/components/`, je `.vue`, `.ts`, `.test.ts`):**
- `Steckbrief` (K-06, zuerst gebaut hier): Modi `stelle-merkmal`, `merkmal-gattung`, Prop `anzeigen`. Prüft: jede Karte im richtigen Feld (mehrere Felder erlaubt, „beide“ nur wenn beide). Kann nicht: Begründungen prüfen.
- `Figurenkarte` (K-05): `felder`, `eigenschaft`. `Handlungstreppe` (K-05): `ordnen` mit Fuß und Höhepunkt, Anzeige, Erweiterung `lehre` (optionales Antwortfeld). `urteil` baut E14.
- `Erzaehlkurve` (K-07): `legen`, `planen`.
- `Schreibfahrplan` (K-01): `anzeigen`, `zuordnen`.
- `TextReader`, `MarkingExercise` (K-16): dünne Hüllen um `AnnotatedText`, `AnnotatedTextExercise`, `markingExercise` aus `@lernapps/app-templates` (0.43.0).
- Warum Komponenten: Karten auf Felder, Stufen und Zonen legen kann kein Block der Runtime (`prefer-built-in-block`); `matching` ordnet nur Paare, kein Feld mit mehreren Karten und kein „beide“.
- Daten als Props aus `src/data/*.yaml` (`steckbriefe`, `figuren`, `fabeln`, `erzaehlkurven`, `schreibformen`), UI-Texte ebenfalls als Props: Komponenten haben keine Texte im Code. Die Komponentenregel erlaubt in `src/components/` nur `<Name>.vue/.ts/.test.ts`.

**Texte (`src/texts/*.md`, Front Matter mit `source`, `licence: gemeinfrei`):** Grimm KHM 1857 „Der süße Brei“; Grimm DS 1816 „Das Riesenspielzeug“; Bürger „Münchhausen“ 1786 (eine kurze Episode); Rechtschreibung nach dem Amtlichen Regelwerk angepasst, Wortlaut unverändert, Hinweis auf der Seite. Eigene Texte (Riesenmärchen, Fabeln nach Äsop, Textstellen im Vorrat) als „für diese App geschrieben“ gekennzeichnet, `licence: CC-BY-4.0`.

**Seiten (Einstieg · Wechsel · Ergebnis · Geschichte):** keine Rahmengeschichte (Issue).
- `steckbrief-maerchen`: Einstieg „Es war einmal ein Toaster …“ – Märchen oder nicht? · Steckbrief ansehen, Karten legen, Fragen · Ergebnis: der gefüllte Märchen-Steckbrief · –
- `figuren-im-maerchen`: Einstieg: Wer hilft Aschenputtel? · Rollen zuordnen, Karte füllen · Ergebnis: Rollen-Übersicht · –
- `ein-maerchen-lesen`: Einstieg: Titel lesen, vermuten · Text lesen, markieren, Fragen · Ergebnis: Belege für jedes Feld · Ausblick Sage
- `steckbrief-sage`: Einstieg: „Noch heute zeigt man am Ufer den Stein …“ · Karten legen · Ergebnis: Sage-Steckbrief
- `maerchen-oder-sage`: Einstieg: zwei Sätze über denselben Drachen · sortieren · Ergebnis: Vergleich mit „beide“
- `zwei-riesen`: Einstieg: Welcher Riese ist „echt“? · zwei Texte lesen, markieren, begründen · Ergebnis: Begründung · Ausblick Fabel
- `steckbrief-fabel`, `handlungstreppe`, `die-lehre`: Tiere → Treppe → Lehre, Ergebnis jeweils Steckbrief, Treppe, eigener Lehrsatz
- `luegengeschichte`, `vorlage-aendern`, `eigene-geschichte`: Steckbrief → Kurve → Plan und Text, Ergebnis: eigene Geschichte, Rückblick auf alle vier Steckbriefe.

**Merkmal-`id`s des Steckbriefs (gleiche `id` = dieselbe Frage, Wert je Gattung eigen):**
- `anfang-schluss` – Wie fängt es an, wie hört es auf? (Märchen: feste Formeln „Es war einmal“, „und wenn sie nicht gestorben sind …“)
- `ort-zeit` – Wann und wo spielt es? (Märchen und Fabel: kaum oder kein genauer Ort und keine genaue Zeit; Sage: ein echter Ort, oft eine Zeit)
- `figuren` – Wer handelt? (Märchen: feste Rollen, Gut und Böse; Sage: Menschen und übernatürliche Wesen; Fabel: Tiere, die wie Menschen sprechen und handeln)
- `wunderbares` – Was ist wunderbar? (Übernatürliches, Zauber, sprechende Dinge und Tiere)
- `zahlen` – Welche Zahlen und Wiederholungen gibt es? (oft 3, 7, 12; Dinge geschehen dreimal)
- `wahrheit` – Will die Geschichte wahr sein? (Sage: ja, mit Beweis „noch heute …“; Lügengeschichte: beteuert die Wahrheit, obwohl sie unmöglich ist)
- `handlung` – Wie läuft die Handlung ab? (Fabel: kurz, Rede und Gegenrede, Ausgangslage, Aktion, Reaktion, Ergebnis)
- `lehre` – Was lehrt die Geschichte? (Fabel: eine Lehre, oft am Ende ausgesprochen)
- `erzaehler` – Wer erzählt? (Lügengeschichte: oft ein Ich-Erzähler, der selbst dabei war)
- `uebertreibung` – Wie wird übertrieben? (Lügengeschichte: die Übertreibungen steigern sich bis zu etwas ganz Unmöglichem)
- `anfang` – Wie fängt es an? (Lügengeschichte: glaubwürdig, alltäglich)

**Neues Kapitel ergänzen:** Gattung als Datensatz in `steckbriefe.yaml` (Merkmal-`id`s bleiben), Karten in den Vorrat, Seite nach dem Muster `steckbrief-maerchen`.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Steckbrief (K-06) bauen: Steckbrief.vue/.ts/.test.ts mit stelle-merkmal, merkmal-gattung, anzeigen; Daten src/data/steckbriefe.yaml (Märchen, Sage, Fabel, Lügengeschichte); viele Seeds im Test
- [x] Kapitel 1 anlegen mit Wiederholung handlung-erschliessen und der Musterseite steckbrief-maerchen: Einstieg, Steckbrief, Steckbrief-Übung, matching und weitere Fragen, scope
<!-- tasks: pattern (2 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: fachlicher Teil der Musterseite frei; andere Seiten erst, wenn der Mensch die Vorschau gesehen hat. Bis dahin Komponenten K-05, K-07, K-01 bauen; Anzeige als eigene Komponente <Name>Anzeige.vue; Aufgabe trägt, was check braucht.
- [x] Figurenkarte und Handlungstreppe (K-05) bauen: felder, eigenschaft, ordnen mit Fuß und Höhepunkt, Anzeige, Erweiterung lehre; Daten figuren.yaml, fabeln.yaml; Tests
- [x] TextReader und MarkingExercise (K-16) als Hüllen; Texte Der süße Brei (Grimm 1857) und Das Riesenspielzeug (Grimm DS 1816), Rechtschreibung angepasst, Quelle geprüft
- [x] Kapitel 1 fertig: figuren-im-maerchen (Rollen als matching, Figurenkarte felder), ein-maerchen-lesen (Markierübung je Feld)
- [x] Kapitel 2 Sage: steckbrief-sage, maerchen-oder-sage (merkmal-gattung), zwei-riesen (Sage und eigenes Riesenmärchen, markieren, begründen)
- [x] Kapitel 3 Fabel: steckbrief-fabel (Figurenkarte eigenschaft), handlungstreppe (Treppe mit Lehre, ordering), die-lehre (Markierübung, open-task Lehre)
- [x] Erzählkurve (K-07: legen, planen) und Schreibfahrplan (K-01: anzeigen, zuordnen) bauen; Daten erzaehlkurven.yaml, schreibformen.yaml mit Checkliste Nach Muster schreiben; Tests
- [x] Kapitel 4 Schreiben: Wiederholung erzaehlung-aufbauen, luegengeschichte (Münchhausen-Episode, Kurve), vorlage-aendern, eigene-geschichte (Fahrplan, Steckbrief anzeigen, open-task mit Punkten aus dem Steckbrief)
- [x] Jede gebaute Komponente und die Erweiterung lehre dem Orchestrator melden; Funde an Vorlage und Werkzeug melden
<!-- tasks: pages (8 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Freigabe des Menschen (über den Orchestrator): Deine App darf online gehen.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] (skipped: Orchestrator: Plan bleibt auf work; meldet sich, falls die Listing-Prüfung ihn auf main braucht) Commit this plan on `main` and push it: the listing check and the review read it there.
- [x] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
      Creator: Orchestrator: Den Katalogeintrag lege ich an; deine Kurzbeschreibung nehme ich.
- [x] (skipped: Plan bleibt auf work, nichts weiter auf main (Orchestrator)) If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
# Den Eintrag in lernapps/apps legt der Orchestrator an; dies ist der Vorschlag.
title: Märchen, Fabeln, Sagen
subject: deutsch
grades: [5, 6]
summary: >-
  Du lernst die Merkmale von Märchen, Sage und Fabel mit einem Steckbrief kennen: Du legst Textstellen auf seine
  Felder, vergleichst Märchen und Sage, ordnest die Handlung einer Fabel auf einer Treppe und findest ihre Lehre.
  Am Ende wird der Steckbrief zum Bauplan, und du schreibst selbst eine Fabel oder eine Lügengeschichte.
url: https://lernapps.net/deutsch-maerchen-fabeln-sagen/
keywords: [Märchen, Fabel, Sage, Textsorten, Gattungsmerkmale, Steckbrief, Lügengeschichte, Lehre, Moral, Grimm, Erzählen]
source: https://github.com/lernapps/deutsch-maerchen-fabeln-sagen
commit: e2ef59734e523925130ae3f580249d7d213e7417
# creator und fitness: ergänzt der Orchestrator (Name nicht bekannt; Tutor/Speicher prüft der Listing-Check).
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

commit; Checkpoints Recherche, Plan, Musterseite und Veröffentlichen bestanden; veröffentlicht (Squash e2ef597, Lauf Pages grün, Live-Prüfung bei 360 px ohne Konsolenfehler). Katalogeintrag: vom Orchestrator.

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

3: „Weiter“ nach einer Pause (Ratenlimit); Rückmeldung 1 zur Vorschau (Treppe vor den Karten, Lehre zuletzt; Fabel von Taube und Ameise fehlte); Rückmeldung 2 (Markier-Aufgabe verriet die Lösung). Dazu Freigaben über den Orchestrator.

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->

- Wiederholung `handlung-erschliessen` nur als Verweis von der Handlungstreppe, keine zweite Wiederholungsseite.
- Münchhausen: Wikisource nicht erreichbar (HTTP 429), deshalb eigene Nacherzählung nach Bürger (CC BY 4.0) statt des Originaltexts.
- K-05 Modus `urteil` nicht gebaut; K-07 `planen` prüft die Reihenfolge nicht (gemeldet).
- Vorlage TextReader/MarkingExercise: `credit` Pflicht und `numberEvery ?? 5`, damit die Typprüfung besteht (gemeldet).
- Reihenfolge Modell vor Karten erst nach Rückmeldung des Creators; die Konzepte sagten es für die Anzeige nicht eindeutig.
