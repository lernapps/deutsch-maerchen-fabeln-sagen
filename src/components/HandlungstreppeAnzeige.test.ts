// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen, src/components/HandlungstreppeAnzeige.test.ts (K-05, Anzeige).
import { expect, test } from "vite-plus/test";
import { anzeigeStufen } from "./Handlungstreppe.ts";

test("die Anzeige zeigt die oberste Stufe zuerst und zählt von unten", () => {
  const s = anzeigeStufen([{ text: "A" }, { text: "B" }, { text: "C" }], ["Anfang", "Mitte"]);
  expect(s.map((x) => x.nummer)).toEqual([3, 2, 1]);
  expect(s[0]).toEqual({ nummer: 3, name: "", text: "C" });
  expect(s[2]).toEqual({ nummer: 1, name: "Anfang", text: "A" });
});
