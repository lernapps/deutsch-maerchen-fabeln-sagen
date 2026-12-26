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
failedChecks: { checks-pass: 5 }
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

Die Kinder verstehen auf jeder Seite, wozu sie das lernen und wie die Teile zusammenhängen, und wenden es am Kapitelende an einer konkreten Lage an.

## Key decisions

- Branch `ueberarbeitung` statt `increment/03-…`, PR nach `main`: Auftrag des Orchestrators.
- Die Checkpoints beantwortet der Orchestrator an Stelle des Creators; den Merge macht er.
- Keine neuen Kompetenzen, Seiten oder Komponenten: Umbau nach Nachtrag 7 im Bestand.
- `scope` bleibt auf jeder Seite: Die App hat offene Aufgaben.

## Notes

**Grundlage:** `docs/konzepte/epic/ueberarbeitung.md` und `regeln.md` (Branch `konzepte/deutsch`, Nachtrag 7), Vorbild Kapitel „Wandel“ in deutsch-sprache-und-wirkung (Branch `work`), Content Guide, Pläne 01 und 02.

**Bestand (14 Seiten):** 12 werden umgebaut, die 2 Wiederholungen bekommen nur Anschluss und Wozu. Gemeinsame Mängel: kein Wozu und kein Anschluss im ersten Absatz; Definition, Steckbrief-Anzeige und „Merke“ sagen dasselbe; offene Aufgaben ohne Lage, Adressat und Material, mit Checklisten zur Form. „Rollen“ (Figuren im Märchen) verrät die Lösung durch die Endungen.

**Quellen:** Keine neuen Tatsachen. Neue Texte sind ausgedacht und als solche gekennzeichnet; die neue Fabel „Die Krähe und der Krug“ ist eine eigene Nacherzählung nach Äsop. Die Orte in neuen Texten kommen schon in der App vor (Bingen am Rhein).

**Nachzug** (Branch `ueberarbeitung-nachzug`, nach dem Merge von PR #8): „Das Riesen-Spielzeug“ Wort für Wort mit
Wikisource (Band 1, 1816, S. 24–25) verglichen: nur Rechtschreibung und Zeichensetzung weichen ab, nichts zu ändern.
Der Plan-Modus der Erzählkurve verlangt ab vier Stichworten auch den Spannungsaufbau (Test ergänzt).

**Offen:** PR #3 (claude/sprachpruefung, Sprachglättung an 11 Dateien in `src/`) ist offen und wird nach dem Umbau nicht mehr sauber mergen.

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
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: Keine neue Art von Inhalt: Umbau in bestehenden Mustern.) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Ja zu Recherche und Plan. Weiter bis „Fertig“ ohne Zwischenstopp, mit den Übernahmen aus PR #3.

### Answers

- Orchestrator, Auftrag: „Überarbeite ‚Märchen, Fabeln, Sagen‘ … nach Nachtrag 7 der gemeinsamen Regeln.“

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] (skipped: Keine neuen Kompetenzen und damit keine neuen Slices je Kompetenz: Umbau der bestehenden Seiten.) Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: Keine neue Komponente und keine neue interaktive Übung.) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja zu Recherche und Plan. Weiter bis „Fertig“ ohne Zwischenstopp, mit den Übernahmen aus PR #3.

### Content method

**Jede umgebaute Seite:** erster Absatz mit Anschluss und Wozu an einer Lage; Einstieg mit Fund; eine Erklärung im Fließtext zu diesem Fund; höchstens ein Merksatz im Text, keine „Merke“-Box; Steckbrief-Anzeige bleibt die einzige Liste der Felder; Definitionen nur für neue Fachwörter.

| Seite | Umbau | Offene Aufgabe |
|---|---|---|
| Wiederholungen (2) | nur Anschluss und Wozu | – |
| Steckbrief Märchen | Fund: dieselbe Nachricht als Bericht und als Märchen | – |
| Figuren | Fund: freundlich aussehende Hexe, unscheinbare Helferin; Rollen-Etiketten neutral („Held oder Heldin“) | – |
| Ein Märchen lesen | Wozu | Jonas schreibt, „Der süße Brei“ sei kein Märchen (keine Hexe, keine Hochzeit, keine Drei). Antworte ihm. |
| Steckbrief Sage, Märchen oder Sage | Erklärung statt Doppelbox | – |
| Zwei Riesen | Wozu | Mara will einen ausgedachten Text (Zwerg, drei Wünsche, Bingen, Stein noch heute) zu den Märchen stellen. Hat sie recht? |
| Steckbrief Fabel | „Tier → Etikett“ wird „Handlung → Eigenschaft“ | – |
| Handlungstreppe | eine Erklärung am Beispiel | – |
| Die Lehre | Hinweisbox in die Erklärung | Neue Fabel „Die Krähe und der Krug“ fürs Fabelbuch; Toms untaugliche Lehre beurteilen und eine bessere begründen |
| Lügengeschichte | Erklärung am Fund | – |
| Vorlage ändern | Wozu, Kurve am Beispiel | Die Fabel mit Möwe, Fisch und Katze für das Fabelbuch erzählen, Lehre bleibt |
| Eigene Geschichte | Fahrplan mit derselben Lage; `eg-plan` geht in `eg-text` auf | Für die Schülerzeitung: die unglaublichste Ausrede, warum du zu spät kamst (Lügengeschichte) |

Checklisten nennen je drei bis vier Inhalte am abgedruckten Material, die Musterlösung erfüllt genau diese.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Der Orchestrator verlangt den Branch ueberarbeitung; er ist von main abgezweigt und der Plan committet.) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Die 14 Seiten nach Nachtrag 7 umbauen, mit den Übernahmen aus PR #3 (ich selbst, kein Sub-Agent: gemeinsame Daten und durchgehender roter Faden).
<!-- tasks: slices (1 added): one per competency, as written in Plan -->
- [x] (skipped: Kein neues Muster: Umbau in bestehenden Mustern.) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] (skipped: Kein neues Muster.) A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Weiter bis „Fertig“ ohne Zwischenstopp (Orchestrator).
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
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: guck Dir die PRs an und merge, wenn es für Dich schlüssig ist (Creator, weitergegeben vom Orchestrator)
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Den Katalogeintrag pflegen Mensch und Orchestrator.) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Kein Push auf main: Der Plan geht mit dem Nachzug-PR.) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: Den Katalogeintrag pflegen Mensch und Orchestrator.) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: PR #8 ist gemergt (Orchestrator).
- [x] (skipped: Kein Push auf main.) If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit. Checkpoints Recherche, Plan und Veröffentlichen bestätigt. PR #8 ist gemergt, die Seite ist online; ein
kleiner Nachzug folgt als zweiter PR.

### Creator turns after the plan

Keine direkten. Über den Orchestrator: Freigabe (zweimal), „Weiter“ nach dem Nutzungslimit, Merge mit Auftrag für den
Nachzug.

### Where I had to guess

- Offen gelassene „Kann“-Befunde der letzten Prüfung: in PR #8 mit Grund aufgeführt.
- Die neue Sage-Aufgabe nennt einen echten Ort und ist deshalb als ausgedacht gekennzeichnet.
- Der Vitest-Zwischenspeicher wurde erst vor den letzten Prüfläufen geleert, nicht vor jedem.
- Leerer Spannungsaufbau: in der ersten Runde als Absicht der Komponente stehen gelassen, im Nachzug abgelehnt, ab
  vier Stichworten wie Einleitung und Schluss.
