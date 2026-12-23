---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Increment: fable-pruefung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Die veröffentlichte App besteht die Fable-Prüfung (Nachtrag 4 der Regeln in #488): Übungen passen zum Inhalt, die Vermittlung ist klar, die Übungen sind nicht trivial, und jedes Kapitel steigt von leicht zu schwer bis zu offenen Aufgaben.

## Key decisions

- Branch `work` statt `increment/02-fable-pruefung`: so verlangt es der Auftrag des Orchestrators.
- `main` in `work` geholt mit dem Stand von `main` für alle Dateien außer dem Plan 01; `main` hatte nur die Squash-Version plus Werkzeug-Updates (app-templates 0.45.5, tooling 0.27.0). Build läuft.
- Checkpoints „Recherche“ und „Plan bestätigen“ mit dem Auftrag des Orchestrators abgehakt, ohne eigene Rückfrage: Der Auftrag legt Prüfen, Beheben und Vorschau-PR fest und verlangt die Meldung erst mit dem PR. (guess)
- Vorschau-PR #7 (https://github.com/lernapps/deutsch-maerchen-fabeln-sagen/pull/7), Checks grün, Vorschau https://lernapps.net/deutsch-maerchen-fabeln-sagen/pr-preview/pr-7/. Nicht gemergt: Der Orchestrator verlangt es so.
- `scope` bleibt auf jeder Seite: Die App hat offene Aufgaben, und die neuen offenen Aufgaben liegen auf Seiten, die schon `scope` haben.

## Notes

- Keine neuen Kompetenzen; Kapitel, Bausteine und Quellen bleiben wie in Plan 01 und im Content Guide.
- Umfang: drin sind Korrekturen an Seiten, Übungen, Daten, Rückmeldungen und Texten der App nach den Funden der
  Fable-Prüfung. Nicht drin: neue Kapitel, neue Komponenten, Änderungen an Vorlage, Werkzeug oder Karte (die gehen als
  Meldung an den Orchestrator).
- Versehen beim Abhaken: Die Aufgabe „Recherche“ steht als erledigt, die Aufgabe „Ansatz und Umfang“ als übersprungen.
  Richtig wäre es umgekehrt: Recherche entfällt (keine neuen Kompetenzen), Ansatz und Umfang stehen hier.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] (skipped: Keine neuen Kompetenzen: nur Korrekturen nach der Fable-Prüfung; die Recherche aus Plan 01 gilt.) Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: Keine neue Art von Inhalt: nur Korrekturen am Bestand.) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Auftrag des Orchestrators: „Behebe seine Funde auf work … Funde an Vorlage, Werkzeug oder Karte behebst du nicht, du meldest sie mir.“

### Answers

- Auftrag des Orchestrators, vom Creator gewünscht: „Fable-Prüfung deiner veröffentlichten App“. Einen Prüf-Agenten mit dem Modell Fable starten, mit Repo, Live-Link, Issue und den vier Prüffragen, ohne mein eigenes Urteil.
- „Behebe seine Funde auf `work`.“ Funde an Vorlage, Werkzeug oder Karte nicht beheben, sondern dem Orchestrator melden.
- „Leg einen Vorschau-PR nach `main` an, mit den Funden, deinen Korrekturen und was offen bleibt (mit Grund). Nicht mergen.“
- Kein neuer Inhalt, keine neuen Kompetenzen: nur Korrekturen am Bestand.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: Keine neue Komponente und keine neue interaktive Übung.) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Auftrag des Orchestrators: „Behebe seine Funde auf work … Leg einen Vorschau-PR nach main an … Nicht mergen.“

### Content method

Nur Muster, Komponenten und Daten, die es schon gibt (Content Guide). Keine neue Komponente, keine neue Abbildung.

- Auswahlfragen: Position der richtigen Option über die Seiten verteilt, Längen angeglichen (Fund 1).
- Markierübungen (`MarkingExercise`): Passagen so kurz wie das Signal, eine Stelle je Frage eindeutig (Funde 2, 4).
- Rückmeldungen über Vorlagen mit Platzhaltern: `{unterschied}` im Vergleich, `{grund}` bei Figurenkarte und
  Erzählkurve. Die Texte darin nennen das Signal und die Probe, nicht die Lösung (Funde 6, 5, 25).
- Offene Aufgaben (`open-task` mit Checkliste und Musterlösung): neu am Ende von „Ein Märchen lesen“ und von „Eine
  Vorlage ändern“; zweite Musterlösung für die Lügengeschichte (Funde 11, 13, 14).
- Daten in `src/data/`: Lehren, Eigenschaften, Karten, Fahrplankarten, Kurven nach den Funden 8, 9, 10, 16, 20, 26, 27.
- Bleibt offen (mit Grund im PR): Plan Feld für Feld in vier Feldern (13b, bräuchte eine neue Komponente), Einstieg
  mit Frage vor der Erklärung (28, bewusstes Muster der App, `einstieg`), Funde V1 bis V4 an Vorlage und Konzept (an
  den Orchestrator).

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Der Orchestrator verlangt den Branch work; work enthält main.) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Ganze App: richtige Option in allen single-choice und self-test an wechselnde Stellen, Längen angleichen (Fund 1). Ich selbst, kein Sub-Agent: berührt alle Seiten.
- [x] Kapitel maerchen: Markierübung mit kurzen Passagen und eindeutigen Aufgaben (2, 4), offene Aufgabe am Ende (14), Gegenbeispiel ohne Gegenspieler (15), Fakt Zauber (19), Karten mit weniger Feldern (20), Rollen ohne Signalwort (21), sooft (17), Klasse 5b (28). Ich selbst: teilt src/data mit den anderen Kapiteln.
- [x] Kapitel sage: Feldfrage und Gründe der Ort-Zeit-Karten (5), Unterschied in der Rückmeldung (6), Reihenfolge Entscheiden vor Markieren (7), kurze Passagen (2), Zwerg-Frage (22), Hameln-Reihenfolge (23), Markieraufgabe verständlich (28). Ich selbst.
- [x] Kapitel fabel: Kasus in der Figurenfrage (3), Reaktion an Fuchs und Rabe statt Taube und Ameise (8), glaubhafte falsche Lehren (9), Distraktoren der Eigenschaften und Löwe (10), dieselbe/gleiche Art (24). Ich selbst.
- [x] Kapitel nach-muster-schreiben: offene Aufgabe Vorlage ändern (11), Rückmeldung im Planen (12), Muster für die Lügengeschichte (13), Zonenfrage und Kartentexte (16), Fabel-Kurve und Rückfrage (25), Ich-Form (26), Fahrplankarten (27), Zählformen (28). Ich selbst.
<!-- tasks: slices (5 added): one per competency, as written in Plan -->
- [x] (skipped: Kein neues Muster: nur Korrekturen in bestehenden Mustern.) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] (skipped: Kein neues Muster: nur Korrekturen in bestehenden Mustern.) A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Kein neues Muster. Auftrag des Orchestrators: „Behebe seine Funde auf work … Leg einen Vorschau-PR nach main an … Dann wartest du.“
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [ ] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [ ] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [ ] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, content guide, messages or answers, and your choice. "None" if none. -->
