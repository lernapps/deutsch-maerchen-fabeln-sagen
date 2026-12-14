// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen, src/components/SteckbriefAnzeige.test.ts (K-06, Anzeige).
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import steckbriefeRoh from "../data/steckbriefe.yaml?raw";
import { blaetter, type Gattung } from "./Steckbrief.ts";

const gattungen = parse(steckbriefeRoh) as Gattung[];

test("die Anzeige zeigt die genannten Gattungen in ihrer Reihenfolge, mit allen Merkmalen", () => {
  const b = blaetter(gattungen, "maerchen, sage");
  expect(b.map((g) => g.id)).toEqual(["maerchen", "sage"]);
  expect(b[0]?.merkmale.length).toBe(5);
  expect(b.map((g) => g.muster)).toEqual([0, 1]);
});

test("nur einige Merkmale, unbekannte Gattungen fallen weg", () => {
  const b = blaetter(gattungen, "fabel,gibtsnicht", "figuren, lehre");
  expect(b.map((g) => g.id)).toEqual(["fabel"]);
  expect(b[0]?.merkmale.map((m) => m.id)).toEqual(["figuren", "lehre"]);
});

test("jede Gattung hat ein eigenes Zeichen und eindeutige Merkmal-ids", () => {
  expect(new Set(gattungen.map((g) => g.zeichen)).size).toBe(gattungen.length);
  for (const g of gattungen) expect(new Set(g.merkmale.map((m) => m.id)).size).toBe(g.merkmale.length);
});
