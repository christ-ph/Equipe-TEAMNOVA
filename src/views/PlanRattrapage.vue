<template>
  <div class="page">
    <header class="entete-page">
      <span class="badge badge-alerte">Lacune détectée</span>
      <h1>On reprend ce point ensemble</h1>
    </header>

    <div v-if="chargement" class="carte carte-chargement">
      <div class="spinner"></div>
      <p>La plateforme prépare ton plan de rattrapage…</p>
    </div>

    <div v-else-if="plan">
      <div class="carte carte-diagnostic">
        <span class="etiquette">Ce qui s'est passé</span>
        <p>{{ plan.diagnostic }}</p>
      </div>

      <div class="carte">
        <span class="etiquette">Rappel de la notion</span>
        <p class="explication">{{ plan.explication_notion }}</p>
      </div>

      <div class="carte carte-exercice-renfort">
        <span class="etiquette">Pour vérifier que c'est bon</span>
        <p class="exercice-renfort">{{ plan.exercice_renforcement }}</p>
        <input v-model="reponseRenfort" class="champ" placeholder="Ta réponse" />
      </div>

      <div class="carte carte-encouragement">
        <p>{{ plan.message_eleve }}</p>
      </div>

      <button class="bouton bouton-principal bouton-large" @click="continuerVersClasse">
        Valider et reprendre le cours de {{ eleve.classe }} →
      </button>
      <p class="note-bas">
        Tu ne perds pas ta place dans le programme de {{ eleve.matiere }} — ce rattrapage
        s'ajoute en plus, sans retarder ta classe.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { genererPlanRattrapage } from '../services/grokService'
import { PLAN_RATTRAPAGE_SECOURS } from '../data/exercicesSecours'

const router = useRouter()
const eleve = ref({})
const plan = ref(null)
const chargement = ref(true)
const reponseRenfort = ref('')

onMounted(async () => {
  const data = sessionStorage.getItem('eleve')
  if (!data) {
    router.push('/connexion')
    return
  }
  eleve.value = JSON.parse(data)

  const notionEnDifficulte = sessionStorage.getItem('notionEnDifficulte') || 'Les fonctions affines'

  try {
    plan.value = await genererPlanRattrapage(
      eleve.value.matiere,
      eleve.value.classe,
      notionEnDifficulte,
      'notion de fonction (programme de 4ème)',
      eleve.value.section
    )
  } catch (err) {
    console.warn('Grok indisponible, utilisation du fallback :', err.message)
    plan.value = PLAN_RATTRAPAGE_SECOURS
  } finally {
    chargement.value = false
  }
})

function continuerVersClasse() {
  router.push('/prof')
}
</script>

<style scoped>
.entete-page {
  margin-bottom: 24px;
}

.entete-page h1 {
  margin-top: 8px;
  font-size: 22px;
}

.carte-chargement {
  text-align: center;
  padding: 40px 24px;
  color: var(--texte-doux);
}

.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--bordure);
  border-top-color: var(--ocre);
  border-radius: 50%;
  margin: 0 auto 16px;
  animation: tourner 0.8s linear infinite;
}

@keyframes tourner {
  to {
    transform: rotate(360deg);
  }
}

.carte-diagnostic {
  background: #fdf3e3;
  border-color: #f0ddb0;
}

.explication {
  line-height: 1.6;
  margin-top: 6px;
}

.carte-exercice-renfort {
  background: #f1f6f3;
  border-color: #d3e5da;
}

.exercice-renfort {
  font-weight: 600;
  margin: 8px 0 14px;
}

.carte-encouragement {
  background: var(--vert-profond);
  color: white;
  text-align: center;
  font-weight: 600;
}

.bouton-large {
  width: 100%;
}

.note-bas {
  text-align: center;
  color: var(--texte-doux);
  font-size: 13px;
  margin-top: 12px;
}
</style>
