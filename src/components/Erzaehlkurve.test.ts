// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen, src/components/Erzaehlkurve.test.ts (K-07).
import { expect, test } from "vite-plus/test";
import { check, describe, generate, reason, solution, wrong, type Geschichte, type Props } from "./Erzaehlkurve.ts";

const luege: Geschichte = {
  id: "pferd",
  titel: "Das Pferd auf dem Kirchturm",
  abschnitte: [
    { id: "e", text: "Ich ritt im Winter nach Russland.", zone: "einleitung", rang: 1, grund: "stellt vor" },
    {
      id: "s1",
      text: "Es schneite so viel, dass alles weiß war.",
      zone: "spannungsaufbau",
      rang: 1,
      grund: "erste Übertreibung",
    },
    {
      id: "s2",
      text: "Ich band mein Pferd an einen Pfahl im Schnee.",
      zone: "spannungsaufbau",
      rang: 2,
      grund: "steigert",
    },
    {
      id: "h",
      text: "Morgens hing mein Pferd oben am Kirchturm.",
      zone: "hoehepunkt",
      rang: 1,
      grund: "ganz unmöglich",
    },
    { id: "z", text: "Ich schoss den Zügel durch und ritt weiter.", zone: "schluss", rang: 1, grund: "löst" },
  ],
};

const offen: Geschichte = {
  id: "garten",
  titel: "Der Schlüssel",
  abschnitte: [
    { id: "a", text: "Jonas half im Garten.", zone: "einleitung", rang: 1, grund: "x" },
    { id: "b", text: "Er suchte im Beet.", zone: "spannungsaufbau", rang: 1, grund: "x" },
    { id: "c", text: "Er suchte im Kompost.", zone: "spannungsaufbau", rang: 2, grund: "x" },
    { id: "d", text: "Da glänzte etwas.", zone: "hoehepunkt", rang: 1, grund: "x" },
    { id: "f", text: "Sie tranken Kakao.", zone: "schluss", rang: 1, grund: "x" },
  ],
  folgen: [["c", "b"]],
};

const texte: Props["texte"] = {
  aufgabe: "Leg {titel} auf die Kurve.",
  zonen: [
    { id: "einleitung", name: "Einleitung", frage: "Wer, wann, wo?" },
    { id: "spannungsaufbau", name: "Spannungsaufbau", frage: "Wird das Problem größer?" },
    { id: "hoehepunkt", name: "Höhepunkt", frage: "Entscheidet es sich hier?" },
    { id: "schluss", name: "Schluss", frage: "Wie endet die Geschichte?" },
  ],
  vorrat: "Abschnitte",
  zone: "{n} {zone}, {anzahl} Karten",
  platz: "Platz {platz} von {von}",
  hoch: "hoch",
  runter: "runter",
  leer: "hier ablegen",
  gelegt: "„{karte}“ liegt bei {ziel}",
  zurueck: "„{karte}“ liegt wieder oben",
  falschZone: "„{abschnitt}“: {grund}",
  falschFolge: "Reihenfolge: „{abschnitt}“ {grund}",
  leereZone: "{zone} ist leer. {frage}",
  einHoehepunkt: "Genau ein Stichwort gehört an den Höhepunkt.",
  unbeantwortet: "Leg jede Karte in eine Zone.",
};

const legen: Props = { modus: "legen", geschichten: [luege, offen], texte };
const planen: Props = {
  modus: "planen",
  plaene: [{ id: "p", auftrag: "Plane eine Lügengeschichte.", woerter: ["Riesenkürbis", "Sturm", "Mond", "Leiter"] }],
  texte,
};

test("legen: viele Startwerte, gemischt, Lösung richtig, falsch falsch", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, legen);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), legen)).toBeDefined();
    expect(generate(seed, legen)).toEqual(task);
  }
});

test("legen: Steigerung in falscher Reihenfolge wird erkannt, erlaubte zweite Folge gilt", () => {
  const t1 = generate(1, { ...legen, auswahl: "pferd" });
  const vertauscht = { ...solution(t1), folge: ["s2", "s1"] };
  expect(check(t1, vertauscht)).toBe(false);
  expect(reason(t1, vertauscht, legen)).toBe("Reihenfolge: „Ich band mein Pferd an einen Pfahl im Schnee.“ steigert");
  const t2 = generate(1, { ...legen, auswahl: "garten" });
  expect(check(t2, { ...solution(t2), folge: ["c", "b"] })).toBe(true);
  expect(check(t2, undefined)).toBe(false);
});

test("planen: jedes Wort liegt, genau ein Höhepunkt, Einleitung, Spannungsaufbau und Schluss belegt", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, planen);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), planen)).toBe("Genau ein Stichwort gehört an den Höhepunkt.");
  }
  const task = generate(1, planen);
  const ohneSchluss = {
    zonen: { Riesenkürbis: "einleitung", Sturm: "spannungsaufbau", Mond: "hoehepunkt", Leiter: "spannungsaufbau" },
    folge: ["Sturm", "Leiter"],
  };
  expect(check(task, ohneSchluss)).toBe(false);
  expect(reason(task, ohneSchluss, planen)).toBe("Schluss ist leer. Wie endet die Geschichte?");
  expect(describe(task, planen, "de").task).toContain("Plane eine Lügengeschichte.");
  const ohneAufbau = {
    zonen: { Riesenkürbis: "einleitung", Sturm: "einleitung", Mond: "hoehepunkt", Leiter: "schluss" },
    folge: [],
  };
  expect(check(task, ohneAufbau)).toBe(false);
  expect(reason(task, ohneAufbau, planen)).toBe("Spannungsaufbau ist leer. Wird das Problem größer?");
});

test("planen: ein Plan, der rückwärts läuft, gilt nicht", () => {
  const task = generate(1, { ...planen, texte: { ...texte, falschPlanFolge: "„{wort}“ vor „{vorher}“?" } });
  const rueckwaerts = {
    zonen: { Riesenkürbis: "schluss", Sturm: "einleitung", Mond: "hoehepunkt", Leiter: "spannungsaufbau" },
    folge: ["Leiter"],
  };
  expect(check(task, rueckwaerts)).toBe(false);
  const tausch = {
    zonen: { Riesenkürbis: "einleitung", Sturm: "hoehepunkt", Mond: "spannungsaufbau", Leiter: "schluss" },
    folge: ["Mond"],
  };
  expect(check(task, tausch)).toBe(false);
  expect(reason(task, tausch, { ...planen, texte: { ...texte, falschPlanFolge: "„{wort}“ vor „{vorher}“?" } })).toBe(
    "„Mond“ vor „Sturm“?",
  );
  const gut = {
    zonen: { Riesenkürbis: "einleitung", Sturm: "spannungsaufbau", Mond: "hoehepunkt", Leiter: "schluss" },
    folge: ["Sturm"],
  };
  expect(check(task, gut)).toBe(true);
});
