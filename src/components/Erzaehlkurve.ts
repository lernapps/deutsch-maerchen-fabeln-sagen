// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen, src/components/Erzaehlkurve.ts. Zuerst gebaut nach K-07
// Erzählkurve (lernapps/app-templates, Branch konzepte/deutsch, docs/konzepte/K-07-erzaehlkurve.md).
// Wer kopiert, nennt diese Herkunft, darf Geschichten, Beschriftungen, Bauformen und Marken ergänzen; die vier
// Grundzonen und ihre Reihenfolge bleiben.
//
// Die Logik von Erzaehlkurve.vue: reine Funktionen, die der Build über feste Startwerte testet.
// - legen (Kern): drei bis acht Abschnitte einer Geschichte, gemischt. Antwort: je Abschnitt die Zone, dazu die
//   Reihenfolge im Spannungsaufbau ({ zonen, folge }). Richtig, wenn jede Zone stimmt und die Folge eine erlaubte ist.
// - planen (Kern): Stichworte statt Abschnitten. Antwort: je Stichwort die Zone. Richtig, wenn jedes Stichwort liegt
//   und genau eines am Höhepunkt; Einleitung, Spannungsaufbau und Schluss müssen belegt sein, wenn es mindestens vier
//   Stichworte sind (offener Punkt 2 der Beschreibung, hier so entschieden). Dazu läuft der Plan nicht rückwärts: Die Stichworte
//   stehen in den Daten in der Reihenfolge der Geschichte, und kein Stichwort liegt in einer früheren Zone oder im
//   Spannungsaufbau vor einem, das in den Daten vor ihm steht (Fable-Prüfung, Fund 12; Erweiterung über K-07 hinaus).
// Nicht gebaut: der Modus pruefen (in der Beschreibung offen) und die Kurve nach der Antwort des Kindes (E11).

import { anders, fuellen, mischen, zufall } from "./Zufall.ts";

export const ZONEN = ["einleitung", "spannungsaufbau", "hoehepunkt", "schluss"] as const;
export type ZoneId = (typeof ZONEN)[number];

export interface Abschnitt {
  /** @verbatim */
  id: string;
  text: string;
  zone: ZoneId;
  /** Ordnet die Abschnitte innerhalb einer Zone, 1 zuerst. */
  rang: number;
  /** Warum der Abschnitt in diese Zone gehört (für die Rückmeldung). */
  grund: string;
}

export interface Geschichte {
  /** @verbatim */
  id: string;
  titel: string;
  abschnitte: Abschnitt[];
  /** Weitere erlaubte Reihenfolgen im Spannungsaufbau (Listen von Abschnitt-ids). @verbatim */
  folgen?: string[][] | undefined;
}

export interface Plan {
  /** @verbatim */
  id: string;
  /** Die Aufgabe, z. B. „Plane eine Lügengeschichte mit diesen Stichworten“. */
  auftrag: string;
  woerter: string[];
}

export interface Zone {
  id: ZoneId;
  name: string;
  frage: string;
}

export interface Texte {
  /** Die Aufgabe, mit {titel} (legen) oder dem Auftrag des Plans (planen). */
  aufgabe: string;
  zonen: Zone[];
  vorrat: string;
  /** Name einer Zone für Screenreader, mit {n}, {zone} und {anzahl}. */
  zone: string;
  /** Platz einer gelegten Karte im Spannungsaufbau, mit {platz} und {von}. */
  platz: string;
  hoch: string;
  runter: string;
  leer: string;
  gelegt: string;
  zurueck: string;
  /** legen: falsche Zone, mit {abschnitt} und {grund}. */
  falschZone: string;
  /** legen: falsche Reihenfolge, mit {abschnitt} und {grund}. */
  falschFolge: string;
  /** planen: eine Zone leer, mit {zone} und {frage}. */
  leereZone: string;
  /** planen: kein oder mehr als ein Höhepunkt. */
  einHoehepunkt: string;
  /** planen: ein Stichwort liegt vor einem, das in der Geschichte vorher kommt, mit {wort} und {vorher}. */
  falschPlanFolge?: string | undefined;
  unbeantwortet: string;
}

export type Modus = "legen" | "planen";

export interface Props {
  modus: Modus;
  geschichten?: Geschichte[] | undefined;
  plaene?: Plan[] | undefined;
  /** Nur diese Geschichten oder Pläne, durch Komma getrennt; leer: alle. @verbatim */
  auswahl?: string | undefined;
  texte: Texte;
}

export interface Task {
  modus: Modus;
  /** id der Geschichte oder des Plans. */
  quelle: string;
  /** Abschnitt-ids (legen) oder Stichworte (planen), gemischt. */
  karten: string[];
  /** legen: je Abschnitt die richtige Zone. */
  richtig: Record<string, ZoneId>;
  /** legen: die erlaubten Reihenfolgen im Spannungsaufbau. */
  folgen: string[][];
}

export interface Answer {
  zonen: Record<string, string>;
  /** Die Reihenfolge der Karten im Spannungsaufbau. */
  folge: string[];
}

const liste = (text: string | undefined) =>
  (text ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

function waehle<T extends { id: string }>(
  alle: readonly T[],
  auswahl: string | undefined,
  next: () => number,
): T | undefined {
  const nur = liste(auswahl);
  const kandidaten = nur.length === 0 ? alle : alle.filter((x) => nur.includes(x.id));
  return kandidaten[Math.floor(next() * kandidaten.length)] ?? kandidaten[0];
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  if (props.modus === "planen") {
    const plan = waehle(props.plaene ?? [], props.auswahl, next);
    return {
      modus: "planen",
      quelle: plan?.id ?? "",
      karten: mischen(plan?.woerter ?? [], next),
      richtig: {},
      // die Reihenfolge der Daten: ein guter Beispielplan für die Lösung
      folgen: [[...(plan?.woerter ?? [])]],
    };
  }
  const g = waehle(props.geschichten ?? [], props.auswahl, next);
  const abschnitte = g?.abschnitte ?? [];
  const ordnung = [...abschnitte].sort((a, b) => ZONEN.indexOf(a.zone) - ZONEN.indexOf(b.zone) || a.rang - b.rang);
  const folge = ordnung.filter((a) => a.zone === "spannungsaufbau").map((a) => a.id);
  return {
    modus: "legen",
    quelle: g?.id ?? "",
    karten: anders(
      ordnung.map((a) => a.id),
      next,
    ),
    richtig: Object.fromEntries(abschnitte.map((a) => [a.id, a.zone])),
    folgen: [folge, ...(g?.folgen ?? [])],
  };
}

const gleich = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((x, i) => x === b[i]);

/** planen: die erste Regel, die die Antwort bricht, oder keine. */
export function planFehler(
  task: Task,
  answer: Answer,
): { art: "leer"; zone: ZoneId } | { art: "hoehepunkt" } | { art: "folge"; wort: string; vorher: string } | undefined {
  const belegt = (zone: ZoneId) => task.karten.filter((w) => answer.zonen[w] === zone).length;
  if (task.karten.some((w) => !ZONEN.includes(answer.zonen[w] as ZoneId))) return { art: "leer", zone: "einleitung" };
  if (belegt("hoehepunkt") !== 1) return { art: "hoehepunkt" };
  if (task.karten.length >= 4)
    for (const zone of ["einleitung", "spannungsaufbau", "schluss"] as const)
      if (belegt(zone) === 0) return { art: "leer", zone };
  // die Reihenfolge der Geschichte: Zone und Platz im Spannungsaufbau dürfen nicht rückwärts laufen
  const soll = task.folgen[0] ?? [];
  const folge = Array.isArray(answer.folge) ? answer.folge : [];
  const rang = (w: string) => {
    const z = ZONEN.indexOf(answer.zonen[w] as ZoneId);
    const p = folge.indexOf(w);
    return z * 100 + (z === 1 && p >= 0 ? p : 0);
  };
  for (let i = 1; i < soll.length; i++)
    for (let j = 0; j < i; j++) {
      const wort = soll[i];
      const vorher = soll[j];
      if (wort !== undefined && vorher !== undefined && rang(wort) < rang(vorher))
        return { art: "folge", wort, vorher };
    }
  return undefined;
}

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined || answer === null || typeof answer.zonen !== "object") return false;
  if (task.modus === "planen") return planFehler(task, answer) === undefined;
  if (!task.karten.every((id) => answer.zonen[id] === task.richtig[id])) return false;
  return task.folgen.some((f) => gleich(f, answer.folge));
}

export function solution(task: Task): Answer {
  if (task.modus === "planen") {
    // das erste Wort in die Einleitung, das letzte in den Schluss, das vorletzte an den Höhepunkt, der Rest dazwischen
    const w = task.folgen[0] ?? task.karten;
    const zonen: Record<string, string> = {};
    w.forEach((wort, i) => {
      zonen[wort] =
        i === 0
          ? "einleitung"
          : i === w.length - 1 && w.length >= 3
            ? "schluss"
            : i === w.length - 2 || w.length === 2
              ? "hoehepunkt"
              : "spannungsaufbau";
    });
    return { zonen, folge: w.filter((x) => zonen[x] === "spannungsaufbau") };
  }
  return { zonen: { ...task.richtig }, folge: [...(task.folgen[0] ?? [])] };
}

export function wrong(task: Task): Answer {
  if (task.modus === "planen") {
    const zonen = Object.fromEntries(task.karten.map((w) => [w, "hoehepunkt"]));
    return { zonen, folge: [] };
  }
  const antwort = solution(task);
  const erster = task.karten.find((id) => task.richtig[id] !== "schluss") ?? task.karten[0];
  if (erster !== undefined) antwort.zonen[erster] = "schluss";
  antwort.folge = antwort.folge.filter((id) => id !== erster);
  return antwort;
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer === null) return undefined;
  if (task.modus === "planen") {
    const f = planFehler(task, answer);
    if (f === undefined) return undefined;
    if (f.art === "hoehepunkt") return props.texte.einHoehepunkt;
    if (f.art === "folge")
      return fuellen(props.texte.falschPlanFolge ?? props.texte.falschFolge, {
        wort: f.wort,
        vorher: f.vorher,
        abschnitt: f.wort,
        grund: "",
      });
    const zone = props.texte.zonen.find((z) => z.id === f.zone);
    return fuellen(props.texte.leereZone, { zone: zone?.name ?? f.zone, frage: zone?.frage ?? "" });
  }
  const g = (props.geschichten ?? []).find((x) => x.id === task.quelle);
  const abschnitt = (id: string) => g?.abschnitte.find((a) => a.id === id);
  const falsch = task.karten.find((id) => answer.zonen[id] !== task.richtig[id]);
  if (falsch !== undefined) {
    const a = abschnitt(falsch);
    const gewaehlt = props.texte.zonen.find((z) => z.id === answer.zonen[falsch])?.name ?? "";
    return fuellen(props.texte.falschZone, { abschnitt: a?.text ?? "", grund: a?.grund ?? "", gewaehlt });
  }
  // die Zonen stimmen, die Reihenfolge im Spannungsaufbau nicht: der erste Abschnitt am falschen Platz
  const soll = task.folgen[0] ?? [];
  const i = answer.folge.findIndex((id, index) => id !== soll[index]);
  const a = abschnitt(answer.folge[i < 0 ? 0 : i] ?? "");
  return fuellen(props.texte.falschFolge, { abschnitt: a?.text ?? "", grund: a?.grund ?? "" });
}

export function unanswered(props: Props, _lang?: string): string {
  return props.texte.unbeantwortet;
}

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const name = (zone: string) => props.texte.zonen.find((z) => z.id === zone)?.name ?? zone;
  if (task.modus === "planen") {
    const plan = (props.plaene ?? []).find((p) => p.id === task.quelle);
    return {
      task: [
        fuellen(props.texte.aufgabe, { titel: plan?.auftrag ?? "" }),
        "",
        ...task.karten.map((w) => `- ${w}`),
      ].join("\n"),
      solution: Object.entries(solution(task).zonen)
        .map(([w, z]) => `- ${w} → ${name(z)}`)
        .join("\n"),
    };
  }
  const g = (props.geschichten ?? []).find((x) => x.id === task.quelle);
  const text = (id: string) => g?.abschnitte.find((a) => a.id === id)?.text ?? id;
  const ordnung = ZONEN.flatMap((z) =>
    z === "spannungsaufbau" ? (task.folgen[0] ?? []) : task.karten.filter((id) => task.richtig[id] === z),
  );
  return {
    task: [
      fuellen(props.texte.aufgabe, { titel: g?.titel ?? "" }),
      "",
      ...task.karten.map((id) => `- ${text(id)}`),
    ].join("\n"),
    solution: ordnung.map((id) => `- ${name(task.richtig[id] ?? "")}: ${text(id)}`).join("\n"),
  };
}

export const about = {
  task: "Erzählkurve: Einleitung, Spannungsaufbau, Höhepunkt und Schluss liegen als Kurve da. Das Kind legt Abschnitte einer Geschichte (oder Stichworte für einen eigenen Plan) in die Zonen und ordnet den Spannungsaufbau mit „hoch“ und „runter“. Dann drückt es „Prüfen“.",
  answer: "Je Abschnitt oder Stichwort die Zone, dazu die Reihenfolge im Spannungsaufbau.",
  correct:
    "Abschnitte: jede Zone wie in der Geschichte, der Spannungsaufbau in einer erlaubten Reihenfolge. Plan: jedes Stichwort hat einen Platz, genau eines am Höhepunkt, Einleitung, Spannungsaufbau und Schluss belegt (ab vier Stichworten).",
  mistakes: [
    "Ein Abschnitt, der die Spannung schon löst, in den Spannungsaufbau oder an den Höhepunkt gelegt.",
    "Die Steigerungen in falscher Reihenfolge: Die größte Übertreibung steht vor einer kleineren.",
  ],
};
