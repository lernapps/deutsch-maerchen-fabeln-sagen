<script setup lang="ts">
// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen, src/components/Erzaehlkurve.vue. Zuerst gebaut nach K-07
// Erzählkurve (lernapps/app-templates, Branch konzepte/deutsch, docs/konzepte/K-07-erzaehlkurve.md).
//
// Oben die Kurve (Schmuck, aria-hidden) mit den Nummern 1 bis 4, darunter die vier Zonen als geordnete Liste mit Nummer,
// Name und Leitfrage. Das Kind tippt eine Karte an und dann eine Zone (oder drückt die Ziffer 1 bis 4). Im
// Spannungsaufbau ordnen „hoch“ und „runter“ die Karten. Eine gelegte Karte antippen schickt sie zurück.
import { computed, nextTick, ref, watch } from "vue";
import { generate, ZONEN, type Answer } from "./Erzaehlkurve.ts";
import { fuellen } from "./Zufall.ts";

type ZoneId = "einleitung" | "spannungsaufbau" | "hoehepunkt" | "schluss";

const props = defineProps<{
  modus: "legen" | "planen";
  /** Geschichten für legen (Daten). */
  geschichten?: {
    /** @verbatim */
    id: string;
    titel: string;
    abschnitte: {
      /** @verbatim */
      id: string;
      text: string;
      zone: "einleitung" | "spannungsaufbau" | "hoehepunkt" | "schluss";
      rang: number;
      grund: string;
    }[];
    /** @verbatim */
    folgen?: string[][];
  }[];
  /** Stichworte für planen (Daten). */
  plaene?: {
    /** @verbatim */
    id: string;
    auftrag: string;
    woerter: string[];
  }[];
  /** Nur diese Geschichten oder Pläne, durch Komma getrennt. @verbatim */
  auswahl?: string;
  texte: {
    aufgabe: string;
    zonen: { id: "einleitung" | "spannungsaufbau" | "hoehepunkt" | "schluss"; name: string; frage: string }[];
    vorrat: string;
    zone: string;
    platz: string;
    hoch: string;
    runter: string;
    leer: string;
    gelegt: string;
    zurueck: string;
    falschZone: string;
    falschFolge: string;
    falschPlanFolge?: string;
    leereZone: string;
    einHoehepunkt: string;
    unbeantwortet: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const geschichte = computed(() => (props.geschichten ?? []).find((g) => g.id === task.value.quelle));
const plan = computed(() => (props.plaene ?? []).find((p) => p.id === task.value.quelle));
const text = (id: string) => geschichte.value?.abschnitte.find((a) => a.id === id)?.text ?? id;

const zonen = ref<Record<string, ZoneId>>({});
// Reihenfolge, in der die Karten gelegt wurden; im Spannungsaufbau ist sie die Folge der Antwort
const reihe = ref<string[]>([]);
const gewaehlt = ref<string | undefined>(undefined);
const meldung = ref("");
const wurzel = ref<HTMLElement | null>(null);

const frei = computed(() => task.value.karten.filter((id) => zonen.value[id] === undefined));
const inZone = (zone: ZoneId) => reihe.value.filter((id) => zonen.value[id] === zone);
const zoneName = (zone: ZoneId) => props.texte.zonen.find((z) => z.id === zone)?.name ?? zone;
const aufgabe = computed(() =>
  fuellen(props.texte.aufgabe, {
    titel: task.value.modus === "planen" ? (plan.value?.auftrag ?? "") : (geschichte.value?.titel ?? ""),
  }),
);

// Eine neue Aufgabe (anderer seed) beginnt leer. Die Eingabe hängt nur am seed, nie an einem neu berechneten task:
// So bleibt die Antwort nach „Prüfen“ stehen.
watch(
  () => props.seed,
  () => {
    zonen.value = {};
    reihe.value = [];
    gewaehlt.value = undefined;
    meldung.value = "";
  },
);

watch(
  () => props.checked,
  (geprueft) => {
    if (geprueft) meldung.value = "";
  },
);

function melden(): void {
  const alle = task.value.karten.every((id) => zonen.value[id] !== undefined);
  emit("answer", alle ? { zonen: { ...zonen.value }, folge: inZone("spannungsaufbau") } : undefined);
}

function fokus(selektor: string): void {
  void nextTick(() => wurzel.value?.querySelector<HTMLElement>(selektor)?.focus());
}

function ablegen(zone: ZoneId): void {
  const id = gewaehlt.value;
  if (id === undefined) return;
  zonen.value = { ...zonen.value, [id]: zone };
  reihe.value = [...reihe.value.filter((x) => x !== id), id];
  gewaehlt.value = undefined;
  meldung.value = fuellen(props.texte.gelegt, { karte: text(id), ziel: zoneName(zone) });
  melden();
  fokus(".kurve-vorrat button, .kurve-gelegt");
}

function zuruecklegen(id: string): void {
  const rest = { ...zonen.value };
  delete rest[id];
  zonen.value = rest;
  reihe.value = reihe.value.filter((x) => x !== id);
  meldung.value = fuellen(props.texte.zurueck, { karte: text(id) });
  melden();
  fokus(`[data-karte="${CSS.escape(id)}"]`);
}

function schieben(id: string, um: number): void {
  const sa = inZone("spannungsaufbau");
  const i = sa.indexOf(id);
  const j = i + um;
  if (i < 0 || j < 0 || j >= sa.length) return;
  const anderer = sa[j] as string;
  const r = [...reihe.value];
  const a = r.indexOf(id);
  const b = r.indexOf(anderer);
  r[a] = anderer;
  r[b] = id;
  reihe.value = r;
  meldung.value = fuellen(props.texte.platz, { platz: j + 1, von: sa.length });
  melden();
  fokus(`[data-gelegt="${CSS.escape(id)}"]`);
}

function taste(e: KeyboardEvent): void {
  if (e.key === "Escape") gewaehlt.value = undefined;
  const n = Number(e.key);
  const zone = ZONEN[n - 1];
  if (gewaehlt.value !== undefined && zone !== undefined) {
    e.preventDefault();
    ablegen(zone);
  }
}
</script>

<template>
  <div ref="wurzel" class="kurve" @keydown="taste">
    <p>{{ aufgabe }}</p>
    <svg class="kurve-bild" viewBox="0 0 400 120" aria-hidden="true" focusable="false">
      <path d="M 10 100 L 90 100 C 160 100 200 25 270 15 C 320 10 340 80 390 95" />
      <text x="50" y="92">1</text>
      <text x="160" y="50">2</text>
      <text x="262" y="40">3</text>
      <text x="365" y="80">4</text>
    </svg>
    <ol class="kurve-zonen">
      <li v-for="(z, n) in texte.zonen" :key="z.id" class="kurve-zone">
        <button type="button" class="kurve-ziel" :disabled="gewaehlt === undefined" @click="ablegen(z.id)">
          <span class="kurve-zonenname">{{ n + 1 }} {{ z.name }}</span>
          <span class="kurve-frage">{{ z.frage }}</span>
          <span v-if="inZone(z.id).length === 0" class="kurve-leer">{{ texte.leer }}</span>
          <span class="kurve-unsichtbar">{{
            fuellen(texte.zone, { n: n + 1, zone: z.name, anzahl: inZone(z.id).length })
          }}</span>
        </button>
        <ul v-if="inZone(z.id).length > 0" class="kurve-gelegte">
          <li v-for="(id, platz) in inZone(z.id)" :key="id">
            <button
              type="button"
              class="kurve-karte kurve-gelegt"
              :data-gelegt="id"
              :aria-description="
                z.id === 'spannungsaufbau'
                  ? fuellen(texte.platz, { platz: platz + 1, von: inZone(z.id).length })
                  : undefined
              "
              @click="zuruecklegen(id)"
              @keydown.up.prevent="z.id === 'spannungsaufbau' && schieben(id, -1)"
              @keydown.down.prevent="z.id === 'spannungsaufbau' && schieben(id, 1)"
            >
              {{ text(id) }}
            </button>
            <span v-if="z.id === 'spannungsaufbau' && inZone(z.id).length > 1" class="kurve-knoepfe">
              <button type="button" :disabled="platz === 0" @click="schieben(id, -1)">{{ texte.hoch }}</button>
              <button type="button" :disabled="platz === inZone(z.id).length - 1" @click="schieben(id, 1)">
                {{ texte.runter }}
              </button>
            </span>
          </li>
        </ul>
      </li>
    </ol>
    <div class="kurve-vorrat" role="group" :aria-label="texte.vorrat">
      <p class="kurve-label">{{ texte.vorrat }}</p>
      <ul>
        <li v-for="id in frei" :key="id">
          <button
            type="button"
            class="kurve-karte"
            :data-karte="id"
            :aria-pressed="gewaehlt === id"
            @click="gewaehlt = gewaehlt === id ? undefined : id"
          >
            {{ text(id) }}
          </button>
        </li>
      </ul>
    </div>
    <p class="kurve-meldung" aria-live="polite">{{ meldung }}</p>
  </div>
</template>

<style scoped>
.kurve ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.kurve-bild {
  width: 100%;
  max-width: 32rem;
  height: auto;
}

.kurve-bild path {
  fill: none;
  stroke: var(--page-accent);
  stroke-width: 4;
}

.kurve-bild text {
  fill: var(--page-text);
  font-size: 18px;
  font-weight: 700;
}

.kurve-label {
  font-weight: 700;
  margin: 0 0 0.5rem;
}

.kurve-vorrat {
  margin: 1rem 0;
  min-height: 2.75rem;
}

.kurve-karte,
.kurve-ziel,
.kurve-knoepfe button {
  min-height: 2.75rem;
  padding: 0.4rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.kurve-karte[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
  border-color: var(--page-accent);
  outline: 3px solid var(--page-accent);
  outline-offset: 2px;
}

.kurve-zonen {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.75rem;
}

@media (min-width: 30rem) {
  .kurve-zonen {
    grid-template-columns: repeat(4, 1fr);
  }
}

.kurve-zone {
  display: grid;
  gap: 0.4rem;
  align-content: start;
}

.kurve-ziel {
  display: flex;
  flex-direction: column;
  width: 100%;
  border-style: dashed;
}

.kurve-ziel:disabled {
  cursor: default;
}

.kurve-zonenname {
  font-weight: 700;
}

.kurve-frage,
.kurve-leer {
  color: var(--page-muted);
}

.kurve-gelegte {
  flex-direction: column;
}

.kurve-knoepfe {
  display: flex;
  gap: 0.4rem;
  margin-top: 0.25rem;
}

/* nur für Screenreader: die Zahl der Karten in der Zone */
.kurve-unsichtbar {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.kurve-meldung {
  min-height: 1.5rem;
  color: var(--page-muted);
}
</style>
