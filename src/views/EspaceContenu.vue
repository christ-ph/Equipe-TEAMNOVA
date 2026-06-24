<template>
  <div class="page">
    <header class="entete-page">
      <span class="badge badge-ocre">Espace contenu — {{ eleve.prof || 'M. Atangana' }}</span>
      <h1>Mon programme et mes cours</h1>
      <p class="sous-titre">
        Ce que vous renseignez ici guide directement les exercices que la plateforme
        propose à vos élèves.
      </p>
    </header>

    <div class="carte">
      <h2 class="titre-section">Programme de la classe</h2>
      <p class="texte-explicatif">
        Listez les notions à couvrir, dans l'ordre. La plateforme s'en sert pour situer
        chaque élève dans la progression.
      </p>
      <textarea
        v-model="programme"
        class="champ champ-texte"
        rows="4"
        placeholder="ex : 1. Calcul littéral — 2. Les fonctions affines — 3. Statistiques — 4. Théorème de Thalès…"
      ></textarea>
    </div>

    <div class="carte">
      <h2 class="titre-section">Contenu du cours du jour</h2>
      <p class="texte-explicatif">
        Collez ou tapez ce que vous avez réellement enseigné (résumé, notes de cours,
        définitions, exemples traités en classe). La plateforme génère ensuite des
        exercices fidèles à ce contenu précis — pas à la notion en général.
      </p>
      <textarea
        v-model="contenuCours"
        class="champ champ-texte champ-large"
        rows="8"
        placeholder="ex : Aujourd'hui nous avons défini la fonction affine f(x) = ax + b. Le coefficient a est le coefficient directeur, b l'ordonnée à l'origine. Nous avons vu que le graphe est une droite. Exemple traité en classe : f(x) = 2x + 3…"
      ></textarea>

      <label class="etiquette champ-espace-haut">Notion évaluée par ce contenu</label>
      <input v-model="notionCiblee" class="champ" placeholder="ex : Les fonctions affines" />
    </div>

    <div v-if="messageSauvegarde" class="carte carte-confirmation">
      ✓ {{ messageSauvegarde }}
    </div>

    <button class="bouton bouton-principal bouton-large" @click="enregistrer">
      Enregistrer et utiliser pour les exercices des élèves
    </button>

    <button class="bouton bouton-secondaire bouton-large" @click="retour">
      ← Retour au tableau de bord
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const eleve = ref({})
const programme = ref('')
const contenuCours = ref('')
const notionCiblee = ref('')
const messageSauvegarde = ref('')

onMounted(() => {
  const data = sessionStorage.getItem('eleve')
  if (data) eleve.value = JSON.parse(data)

  // Recharger un contenu déjà saisi précédemment, s'il existe
  const contenuExistant = sessionStorage.getItem('contenuCoursProf')
  if (contenuExistant) {
    const parsed = JSON.parse(contenuExistant)
    programme.value = parsed.programme || ''
    contenuCours.value = parsed.contenuCours || ''
    notionCiblee.value = parsed.notionCiblee || ''
  }
})

function enregistrer() {
  sessionStorage.setItem(
    'contenuCoursProf',
    JSON.stringify({
      programme: programme.value,
      contenuCours: contenuCours.value,
      notionCiblee: notionCiblee.value,
    })
  )
  messageSauvegarde.value = 'Contenu enregistré — les prochains exercices générés s\'appuieront sur ce cours.'
  setTimeout(() => {
    messageSauvegarde.value = ''
  }, 4000)
}

function retour() {
  router.push('/prof')
}
</script>

<style scoped>
.entete-page {
  margin-bottom: 24px;
}

.entete-page h1 {
  margin-top: 8px;
}

.sous-titre {
  color: var(--texte-doux);
  font-size: 14px;
  margin-top: 4px;
  line-height: 1.5;
}

.titre-section {
  font-size: 18px;
  margin-bottom: 10px;
}

.texte-explicatif {
  color: var(--texte-doux);
  font-size: 13px;
  margin-bottom: 14px;
  line-height: 1.5;
}

.champ-texte {
  font-family: var(--police-corps);
  resize: vertical;
  line-height: 1.5;
}

.champ-large {
  min-height: 140px;
}

.champ-espace-haut {
  margin-top: 16px;
}

.carte-confirmation {
  background: #e4f1e9;
  color: var(--succes);
  border-color: #c3e0cf;
  font-weight: 600;
  text-align: center;
}

.bouton-large {
  width: 100%;
  margin-bottom: 10px;
}
</style>
