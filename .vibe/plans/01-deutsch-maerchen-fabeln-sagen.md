---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: explore
prePushFailures: 0
failedChecks: {}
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
- [ ] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.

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

- [ ] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [ ] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [ ] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [ ] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [ ] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [ ] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [ ] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [ ] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [ ] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [ ] Load skill `lernapps-explainer`.
- [ ] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [ ] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
<!-- tasks: pattern: the one page or screen that is the pattern for the others -->
- [ ] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [ ] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [ ] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
<!-- tasks: pages: the other pages or screens, after the pattern -->
- [ ] Update the content guide so that it describes the app as built (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [ ] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [ ] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
