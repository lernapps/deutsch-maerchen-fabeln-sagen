// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen, src/components/Steckbrief.test.ts (K-06).
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import kartenRoh from "../data/steckbrief-karten.yaml?raw";
import steckbriefeRoh from "../data/steckbriefe.yaml?raw";
import { BEIDE, check, describe, generate, reason, solution, wrong, type Props } from "./Steckbrief.ts";

const gattungen = parse(steckbriefeRoh) as Props["gattungen"];
const karten = parse(kartenRoh) as Props["karten"];

const texte: Props["texte"] = {
  aufgabe: "Welches Merkmal des Steckbriefs {gattung} zeigt jede Karte?",
  beide: "beide",
  ablegen: "hier ablegen",
  vorrat: "Karten",
  feld: "{ziel}, {n} Karten",
  gelegt: "„{karte}“ liegt bei {ziel}.",
  zurueck: "„{karte}“ liegt wieder bei den Karten.",
  falschMerkmal: "„{karte}“: {grund} Frag dich: {frage}",
  falschGattung: "„{karte}“: {unterschied}",
  unbeantwortet: "Leg jede Karte auf ein Feld.",
};

const maerchen: Props = { modus: "stelle-merkmal", gattungen, karten, gattung: "maerchen", anzahl: 5, texte };

test("jede Karte des Vorrats nennt nur Gattungen und Merkmale, die es gibt", () => {
  for (const karte of karten) {
    expect(karte.zeigt.length).toBeGreaterThan(0);
    for (const z of karte.zeigt) {
      const g = gattungen.find((x) => x.id === z.gattung);
      expect(g, `${karte.id}: ${z.gattung}`).toBeDefined();
      expect(
        g?.merkmale.some((m) => m.id === z.merkmal),
        `${karte.id}: ${z.merkmal}`,
      ).toBe(true);
      expect(z.grund.length).toBeGreaterThan(3);
    }
  }
  expect(new Set(karten.map((k) => k.id)).size).toBe(karten.length);
});

test("stelle-merkmal: viele Startwerte, die Lösung stimmt, die falsche Antwort nicht", () => {
  for (let seed = 1; seed <= 500; seed++) {
    const task = generate(seed, maerchen);
    expect(task.karten.length).toBe(5);
    expect(new Set(task.karten).size).toBe(5);
    // jedes der fünf Felder hat mindestens eine Karte, die nur dorthin gehört
    const eindeutig = task.karten.filter((id) => task.richtig[id]?.length === 1).map((id) => task.richtig[id]?.[0]);
    expect(new Set(eindeutig).size).toBe(5);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), maerchen)).toMatch(/^„/);
    expect(generate(seed, maerchen)).toEqual(task);
  }
});

test("eine Karte mit zwei Merkmalen gilt auf beiden Feldern", () => {
  const task = {
    ...generate(1, maerchen),
    karten: ["m-sieben-berge"],
    richtig: { "m-sieben-berge": ["ort-zeit", "zahlen"] },
  };
  expect(check(task, { "m-sieben-berge": "zahlen" })).toBe(true);
  expect(check(task, { "m-sieben-berge": "ort-zeit" })).toBe(true);
  expect(check(task, { "m-sieben-berge": "figuren" })).toBe(false);
  expect(reason(task, { "m-sieben-berge": "figuren" }, maerchen)).toContain("Hinter den sieben Bergen");
});

test("ohne Antwort und mit fehlender Karte ist es falsch", () => {
  const task = generate(7, maerchen);
  expect(check(task, undefined)).toBe(false);
  const teil = solution(task);
  delete teil[task.karten[0] ?? ""];
  expect(check(task, teil)).toBe(false);
});

test("describe nennt Karten, Felder und Lösung", () => {
  const task = generate(3, maerchen);
  const text = describe(task, maerchen, "de");
  expect(text.task).toContain("Märchen");
  for (const id of task.karten) expect(text.task).toContain(karten.find((k) => k.id === id)?.text ?? "x");
  expect(text.solution).toContain("→");
});

test("merkmal-gattung: „beide“ nur, wenn die Karte zu beiden passt", () => {
  const kartenPaar: Props["karten"] = [
    {
      id: "a",
      text: "A",
      zeigt: [{ gattung: "maerchen", merkmal: "figuren", grund: "x" }],
      unterschied: "nur Märchen",
    },
    { id: "b", text: "B", zeigt: [{ gattung: "sage", merkmal: "ort-zeit", grund: "x" }], unterschied: "nur Sage" },
    {
      id: "c",
      text: "C",
      zeigt: [
        { gattung: "maerchen", merkmal: "wunderbares", grund: "x" },
        { gattung: "sage", merkmal: "wunderbares", grund: "x" },
      ],
      unterschied: "beide",
    },
    { id: "d", text: "D", zeigt: [{ gattung: "sage", merkmal: "wahrheit", grund: "x" }], unterschied: "nur Sage" },
    { id: "e", text: "E", zeigt: [{ gattung: "fabel", merkmal: "lehre", grund: "x" }], unterschied: "Fabel" },
  ];
  const vergleich: Props = {
    ...maerchen,
    modus: "merkmal-gattung",
    gattung: "maerchen,sage",
    karten: kartenPaar,
    anzahl: 4,
  };
  for (let seed = 1; seed <= 100; seed++) {
    const task = generate(seed, vergleich);
    expect(task.karten).not.toContain("e");
    expect(task.karten).toContain("c");
    expect(task.richtig["c"]).toEqual([BEIDE]);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, { ...solution(task), c: "maerchen" })).toBe(false);
    expect(check(task, wrong(task))).toBe(false);
  }
  const task = generate(1, vergleich);
  expect(reason(task, { ...solution(task), c: "sage" }, vergleich)).toBe("„C“: beide");
});

test("echte Daten: jede Gattung und der Vergleich Märchen–Sage über viele Startwerte", () => {
  for (const g of ["maerchen", "sage", "fabel", "luegengeschichte"]) {
    const p: Props = { modus: "stelle-merkmal", gattungen, karten, gattung: g, anzahl: 6, texte };
    const felder = gattungen.find((x) => x.id === g)?.merkmale.length ?? 0;
    for (let seed = 1; seed <= 100; seed++) {
      const task = generate(seed, p);
      expect(task.karten.length, g).toBe(6);
      expect(task.karten.every((id) => karten.find((k) => k.id === id)?.art !== "merkmal")).toBe(true);
      const eindeutig = new Set(
        task.karten.filter((id) => task.richtig[id]?.length === 1).map((id) => task.richtig[id]?.[0]),
      );
      expect(eindeutig.size, `${g} ${seed}`).toBeGreaterThanOrEqual(felder - 1);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
    }
  }
  const vergleich: Props = { modus: "merkmal-gattung", gattungen, karten, gattung: "maerchen,sage", anzahl: 6, texte };
  for (let seed = 1; seed <= 100; seed++) {
    const task = generate(seed, vergleich);
    expect(task.karten.length).toBe(6);
    const ziele = new Set(task.karten.map((id) => task.richtig[id]?.[0]));
    expect(ziele).toEqual(new Set(["maerchen", "sage", BEIDE]));
    expect(task.karten.every((id) => karten.find((k) => k.id === id)?.unterschied !== undefined)).toBe(true);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
  }
});

test("die Rückmeldung nennt die gewählte Frage und das Signal, nicht das richtige Feld", () => {
  const p: Props = {
    ...maerchen,
    texte: { ...texte, falschMerkmal: "„{karte}“ passt nicht zu „{gewaehlt}“. Achte auf {signal}." },
  };
  const task = { ...generate(1, p), karten: ["m-drei-aufgaben"], richtig: { "m-drei-aufgaben": ["zahlen"] } };
  const r = reason(task, { "m-drei-aufgaben": "figuren" }, p);
  expect(r).toBe(
    "„Drei schwere Aufgaben musste er lösen.“ passt nicht zu „Wer handelt?“. Achte auf „Drei schwere Aufgaben“.",
  );
  expect(r).not.toContain("Zahlen");
});
