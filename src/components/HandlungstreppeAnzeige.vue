<script setup lang="ts">
// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen, src/components/HandlungstreppeAnzeige.vue. Zuerst gebaut nach K-05
// (docs/konzepte/K-05-figurenkarte.md), Anzeige. Die Treppe einer Geschichte zeigt nur: Stufen von unten nach oben,
// optional die Lehre neben der obersten Stufe. Keine Antwort, kein „Prüfen“. Eine eigene Komponente, weil eine
// Komponente, die answer meldet, immer eine Übung ist.
import { computed } from "vue";
import { anzeigeStufen } from "./Handlungstreppe.ts";

const props = defineProps<{
  /** Die Geschichte als Bauplan (ein Datensatz). */
  geschichte: {
    titel: string;
    schritte: { text: string }[];
    lehren?: { text: string; richtig: boolean }[];
  };
  /** Namen der Stufen von unten nach oben. */
  stufenNamen?: string[];
  /** Überschrift der Lehre, z. B. „Lehre“. */
  lehre?: string;
}>();

const stufen = computed(() => anzeigeStufen(props.geschichte.schritte, props.stufenNamen));
const richtigeLehre = computed(() => props.geschichte.lehren?.find((l) => l.richtig)?.text);
</script>

<template>
  <div class="treppe-anzeige">
    <p class="treppe-anzeige-titel">{{ geschichte.titel }}</p>
    <p v-if="lehre && richtigeLehre" class="treppe-anzeige-lehre">
      <strong>{{ lehre }}:</strong> {{ richtigeLehre }}
    </p>
    <ol reversed>
      <li v-for="s in stufen" :key="s.nummer" :style="{ '--versatz': s.nummer - 1 }">
        <strong v-if="s.name">{{ s.name }}:</strong> {{ s.text }}
      </li>
    </ol>
  </div>
</template>

<style scoped>
.treppe-anzeige ol {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.4rem;
}

.treppe-anzeige li {
  margin-left: calc(var(--versatz) * 0.6rem);
  padding: 0.5rem;
  border-left: 4px solid var(--page-border);
  border-bottom: 4px solid var(--page-border);
  background: var(--page-surface);
  color: var(--page-text);
}

@media (min-width: 40rem) {
  .treppe-anzeige li {
    margin-left: calc(var(--versatz) * 2rem);
  }
}

.treppe-anzeige-titel {
  font-weight: 700;
}

.treppe-anzeige-lehre {
  padding: 0.5rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
}
</style>
