// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen, src/components/Handlungstreppe.test.ts (K-05).
import { expect, test } from "vite-plus/test";
import {
  anzeigeStufen,
  check,
  describe,
  folgeStimmt,
  generate,
  reason,
  solution,
  wrong,
  type Geschichte,
  type Props,
} from "./Handlungstreppe.ts";

const fabel: Geschichte = {
  id: "fuchs-rabe",
  titel: "Der Fuchs und der Rabe",
  schritte: [
    { id: "a", text: "Ein Rabe sitzt mit Käse auf dem Ast.", grund: "Ausgangslage zuerst." },
    { id: "b", text: "Der Fuchs lobt den Raben.", grund: "Das Lob braucht den Raben mit dem Käse." },
    { id: "c", text: "Der Rabe öffnet den Schnabel.", grund: "Erst das Lob, dann die Antwort." },
    { id: "d", text: "Der Käse fällt herunter.", grund: "Der Käse fällt erst, wenn der Schnabel offen ist." },
  ],
  lehren: [
    {
      id: "l1",
      text: "Trau keinem Schmeichler.",
      richtig: true,
      grund: "Der Fuchs lobt nur, um an den Käse zu kommen.",
    },
    { id: "l2", text: "Iss schnell.", richtig: false, grund: "Der Käse ist nur eine Einzelheit." },
    { id: "l3", text: "Singen wird belohnt.", richtig: false, grund: "„Der Käse fällt herunter.“" },
  ],
};

const geschichte: Geschichte = {
  id: "kiste",
  titel: "Die Kiste",
  schritte: [
    { id: "k1", text: "Lea findet eine Kiste.", grund: "Am Anfang." },
    { id: "k2", text: "Sie sucht im Keller.", grund: "Suchen." },
    { id: "k3", text: "Sie sucht im Garten.", grund: "Suchen." },
    { id: "k4", text: "Sie öffnet die Kiste.", grund: "Hier entscheidet sich alles." },
  ],
  vertauschbar: [["k2", "k3"]],
  hoehepunkt: "k4",
  ort: { richtig: "im Haus", falsch: ["im Schwimmbad", "auf dem Schiff"] },
  zeit: { richtig: "am Samstag", falsch: ["in der Nacht", "im Winter"] },
  figuren: [
    { name: "Lea", rolle: "haupt" },
    { name: "Opa", rolle: "neben" },
  ],
};

const texte: Props["texte"] = {
  aufgabe: "Ordne {titel}.",
  stufe: "Stufe {n} von {von} {name}",
  ablegen: "hier ablegen",
  vorrat: "Schritte",
  hoch: "hoch",
  runter: "runter",
  hoehepunkt: "Höhepunkt",
  fuss: "Fuß der Treppe",
  ort: "Ort",
  zeit: "Zeit",
  bitteWaehlen: "bitte wählen",
  haupt: "Hauptfigur",
  neben: "Nebenfigur",
  lehre: "Lehre",
  gelegt: "„{karte}“ liegt auf {ziel}",
  zurueck: "„{karte}“ liegt wieder bei den Schritten",
  falschFolge: "„{schritt}“ steht noch nicht richtig. {grund}",
  falschHoehepunkt: "„{schritt}“ ist nicht der Höhepunkt. {grund}",
  falschFuss: "Schau noch einmal: {was}",
  falschLehre: "„{lehre}“: {grund}",
  unbeantwortet: "Leg jeden Schritt auf eine Stufe.",
};

const lehre: Props = { modus: "lehre", geschichten: [fabel, geschichte], auswahl: "fuchs-rabe", texte };
const ordnen: Props = {
  modus: "ordnen",
  geschichten: [fabel, geschichte],
  auswahl: "kiste",
  fussZeigen: true,
  hoehepunktMarkieren: true,
  texte,
};

test("lehre: viele Startwerte, gemischt, Lösung richtig, falsche Antwort falsch", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, lehre);
    expect(task.karten).not.toEqual(task.folge);
    expect([...task.karten].sort()).toEqual(["a", "b", "c", "d"]);
    expect(task.lehren?.angebote.length).toBe(3);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), lehre)).toBeDefined();
    expect(generate(seed, lehre)).toEqual(task);
  }
});

test("lehre: falsche Lehre nennt die widersprechende Stelle; ohne Lehre unvollständig", () => {
  const task = generate(1, lehre);
  const antwort = { ...solution(task), lehre: "l3" };
  expect(check(task, antwort)).toBe(false);
  expect(reason(task, antwort, lehre)).toBe("„Singen wird belohnt.“: „Der Käse fällt herunter.“");
  const ohne = { folge: solution(task).folge };
  expect(check(task, ohne)).toBe(false);
  expect(check(task, undefined)).toBe(false);
});

test("Reaktion vor Aktion: die Rückmeldung nennt den Schritt und den Grund", () => {
  const task = generate(2, lehre);
  const antwort = { ...solution(task), folge: ["a", "c", "b", "d"] };
  expect(check(task, antwort)).toBe(false);
  expect(reason(task, antwort, lehre)).toBe(
    "„Der Rabe öffnet den Schnabel.“ steht noch nicht richtig. Erst das Lob, dann die Antwort.",
  );
});

test("ordnen: vertauschbare Schritte gelten in beiden Reihenfolgen; Höhepunkt und Fuß werden geprüft", () => {
  for (let seed = 1; seed <= 100; seed++) {
    const task = generate(seed, ordnen);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, { ...solution(task), folge: ["k1", "k3", "k2", "k4"] })).toBe(true);
    expect(check(task, { ...solution(task), folge: ["k2", "k1", "k3", "k4"] })).toBe(false);
    expect(check(task, { ...solution(task), hoehepunkt: "k1" })).toBe(false);
    expect(check(task, { ...solution(task), ort: "im Schwimmbad" })).toBe(false);
    expect(check(task, { ...solution(task), rollen: { Lea: "neben", Opa: "neben" } })).toBe(false);
    expect(check(task, wrong(task))).toBe(false);
    expect(task.ort?.angebote.length).toBe(3);
  }
  expect(folgeStimmt(generate(1, ordnen), ["k1", "k1", "k3", "k4"])).toBe(false);
});

test("describe nennt Schritte, Lehren und Lösung; die Anzeige zählt von unten", () => {
  const d = describe(generate(1, lehre), lehre, "de");
  expect(d.task).toContain("Ordne Der Fuchs und der Rabe.");
  expect(d.task).toContain("Iss schnell.");
  expect(d.solution).toContain("1. Ein Rabe sitzt mit Käse auf dem Ast.");
  expect(d.solution).toContain("Lehre: Trau keinem Schmeichler.");
  const s = anzeigeStufen(fabel.schritte, ["Ausgangslage", "Aktion", "Reaktion", "Ergebnis"]);
  expect(s[0]).toEqual({ nummer: 4, name: "Ergebnis", text: "Der Käse fällt herunter." });
});
