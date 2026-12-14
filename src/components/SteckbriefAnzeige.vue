<script setup lang="ts">
// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen, src/components/SteckbriefAnzeige.vue. Zuerst gebaut nach K-06
// Gattungs-Steckbrief (lernapps/app-templates, Branch konzepte/deutsch, docs/konzepte/K-06-steckbrief.md), Anzeige.
//
// Die Anzeige des Steckbriefs: ein oder mehrere gefüllte Steckbriefe mit Frage und Merksatz je Feld, ohne Karten und
// ohne „Prüfen“, als Werkzeug und Bauplan beim Schreiben. Sie meldet keine Antwort. Die Beschreibung nennt dafür eine
// Prop `anzeigen` an Steckbrief.vue; das geht nicht, weil der Explainer jede Komponente, die answer meldet, als Übung
// behandelt. Darum ist die Anzeige eine eigene Komponente mit denselben Daten.
import { computed } from "vue";
import { blaetter } from "./Steckbrief.ts";

const props = defineProps<{
  /** Die Gattungen mit ihren Merkmalen (Daten: steckbriefe). */
  gattungen: {
    /** @verbatim */
    id: string;
    name: string;
    zeichen: string;
    merkmale: {
      /** @verbatim */
      id: string;
      frage: string;
      merksatz: string;
    }[];
  }[];
  /** Die Gattungen, die die Anzeige zeigt, durch Komma getrennt („maerchen“ oder „maerchen,sage“). @verbatim */
  gattung: string;
  /** Nur diese Merkmale zeigen, durch Komma getrennt; leer: alle. @verbatim */
  merkmale?: string;
}>();

const gezeigt = computed(() => blaetter(props.gattungen, props.gattung, props.merkmale));
</script>

<template>
  <div class="steckbrief-anzeige">
    <div v-for="g in gezeigt" :key="g.id" class="steckbrief-anzeige-blatt" :class="`steckbrief-muster-${g.muster}`">
      <p class="steckbrief-anzeige-name">
        <span aria-hidden="true">{{ g.zeichen }}</span> {{ g.name }}
      </p>
      <dl>
        <template v-for="m in g.merkmale" :key="m.id">
          <dt>{{ m.frage }}</dt>
          <dd>{{ m.merksatz }}</dd>
        </template>
      </dl>
    </div>
  </div>
</template>

<style scoped>
.steckbrief-anzeige {
  display: grid;
  gap: 0.75rem;
}

@media (min-width: 40rem) {
  .steckbrief-anzeige:has(> :nth-child(2)) {
    grid-template-columns: 1fr 1fr;
  }
}

.steckbrief-anzeige-blatt {
  padding: 0.75rem 1rem;
  border: 3px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
}

.steckbrief-muster-1 {
  border-style: double;
  border-width: 5px;
}

.steckbrief-anzeige-name {
  font-weight: 700;
  margin: 0 0 0.5rem;
}

.steckbrief-anzeige dl {
  margin: 0;
}

.steckbrief-anzeige dt {
  font-weight: 700;
  margin-top: 0.5rem;
}

.steckbrief-anzeige dd {
  margin: 0.1rem 0 0;
}
</style>
