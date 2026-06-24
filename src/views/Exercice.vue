<template>
  <div class="page">
    <header class="entete-page">
      <span class="badge badge-ocre">Révision · {{ eleve.matiere }}</span>
      <h1>Exercice du jour</h1>
    </header>

    <div v-if="chargement" class="carte carte-chargement">
      <div class="spinner"></div>
      <p>Génération de ton exercice, adapté au contexte camerounais…</p>
    </div>

    <div v-else-if="erreurChargement" class="carte">
      <p class="texte-erreur">{{ erreurChargement }}</p>
      <button class="bouton bouton-secondaire" @click="chargerExercice">Réessayer</button>
    </div>

    <div v-else-if="exercice">
      <div v-if="baseSurCoursProf" class="bandeau-source">
        ✓ Exercice généré à partir du cours déposé par {{ eleve.prof }}
      </div>
      <div class="carte">
        <span class="badge badge-succes badge-notion">{{ exercice.notion_evaluee }}</span>
        <p class="enonce">{{ exercice.enonce }}</p>
        <p class="donnees"><strong>Données :</strong> {{ exercice.donnees }}</p>

        <ol class="liste-questions">
          <li v-for="(q, i) in exercice.questions" :key="i">{{ q }}</li>
        </ol>
      </div>

      <div class="carte">
        <label class="etiquette">Ta réponse</label>
        <p class="texte-explicatif">
          Réponds aux questions ci-dessus. Ton professeur pourra voir ta réponse.
        </p>
        <textarea
          v-model="reponseEleve"
          class="champ champ-reponse"
          rows="4"
          placeholder="Écris ta réponse ici…"
        ></textarea>

        <label class="etiquette champ-espace-haut">As-tu réussi à répondre ?</label>
        <div class="boutons-evaluation">
          <button class="bouton bouton-reussite" :disabled="!reponseEleve.trim()" @click="repondre(true)">
            ✓ Oui, j'ai répondu
          </button>
          <button class="bouton bouton-difficulte" @click="repondre(false)">
            ✗ Non, c'est difficile
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { genererExercice } from '../services/grokService'
import { getExerciceSecours } from '../data/exercicesSecours'
import { PARCOURS_DEMO_MVP } from '../data/catalogue'

const router = useRouter()
const eleve = ref({})
const exercice = ref(null)
const chargement = ref(true)
const erreurChargement = ref('')
const baseSurCoursProf = ref(false)
const reponseEleve = ref('')

onMounted(() => {
  const data = sessionStorage.getItem('eleve')
  if (!data) {
    router.push('/connexion')
    return
  }
  eleve.value = JSON.parse(data)
  chargerExercice()
})

async function chargerExercice() {
  chargement.value = true
  erreurChargement.value = ''

  // Si le professeur a renseigné un contenu de cours (Espace Contenu), on s'en sert en
  // priorité : la notion ciblée et le texte du cours guident la génération. Sinon, on
  // retombe sur la notion par défaut du parcours de démonstration.
  const contenuProf = sessionStorage.getItem('contenuCoursProf')
  let notionPrincipale = PARCOURS_DEMO_MVP.notionPrincipale
  let contexteCours = ''

  if (contenuProf) {
    const parsed = JSON.parse(contenuProf)
    if (parsed.notionCiblee?.trim()) notionPrincipale = parsed.notionCiblee.trim()
    if (parsed.contenuCours?.trim()) {
      contexteCours = parsed.contenuCours.trim()
      baseSurCoursProf.value = true
    }
  }

  try {
    const resultat = await genererExercice(
      eleve.value.matiere,
      notionPrincipale,
      eleve.value.classe,
      eleve.value.section,
      contexteCours
    )
    exercice.value = resultat
  } catch (err) {
    console.warn('Grok indisponible, utilisation du fallback :', err.message)
    const secours = getExerciceSecours(
      eleve.value.section,
      eleve.value.classe,
      eleve.value.matiere,
      notionPrincipale
    )
    if (secours) {
      exercice.value = secours
    } else {
      erreurChargement.value = "Impossible de générer l'exercice pour le moment."
    }
  } finally {
    chargement.value = false
  }
}

function repondre(aCompris) {
  // Sauvegarde de la réponse pour que le professeur puisse la consulter et l'évaluer
  // (scénario 9 : le prof a les résultats des exercices proposés par la plateforme).
  const reponses = JSON.parse(sessionStorage.getItem('reponsesEleves') || '[]')
  reponses.unshift({
    prenom: eleve.value.prenom,
    matricule: eleve.value.matricule,
    notion: exercice.value.notion_evaluee,
    enonce: exercice.value.enonce,
    reponse: reponseEleve.value.trim() || '(aucune réponse saisie)',
    solutionAttendue: exercice.value.solution,
    aReussi: aCompris,
    date: new Date().toLocaleString('fr-FR'),
  })
  sessionStorage.setItem('reponsesEleves', JSON.stringify(reponses))

  if (aCompris) {
    router.push('/prof')
  } else {
    sessionStorage.setItem('notionEnDifficulte', exercice.value.notion_evaluee)
    router.push('/rattrapage')
  }
}
</script>

<style scoped>
.entete-page {
  margin-bottom: 24px;
}

.entete-page h1 {
  margin-top: 8px;
}

.bandeau-source {
  background: #e4f1e9;
  color: var(--succes);
  font-size: 13px;
  font-weight: 600;
  padding: 10px 14px;
  border-radius: 8px;
  margin-bottom: 14px;
  text-align: center;
}

.champ-reponse {
  font-family: var(--police-corps);
  resize: vertical;
}

.champ-espace-haut {
  margin-top: 16px;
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

.badge-notion {
  margin-bottom: 14px;
}

.enonce {
  font-size: 15px;
  line-height: 1.6;
  margin-bottom: 10px;
}

.donnees {
  font-size: 14px;
  color: var(--texte-doux);
  background: var(--fond);
  border-radius: 8px;
  padding: 12px 14px;
  line-height: 1.5;
}

.liste-questions {
  margin-top: 16px;
  padding-left: 20px;
  line-height: 1.8;
}

.texte-explicatif {
  color: var(--texte-doux);
  font-size: 13px;
  margin-bottom: 14px;
}

.boutons-evaluation {
  display: flex;
  gap: 12px;
}

.bouton-reussite {
  flex: 1;
  background: #e4f1e9;
  color: var(--succes);
}

.bouton-reussite:hover {
  background: #d3e8db;
}

.bouton-difficulte {
  flex: 1;
  background: #f7e4e1;
  color: var(--alerte);
}

.bouton-difficulte:hover {
  background: #f2d4cf;
}

.texte-erreur {
  color: var(--alerte);
  margin-bottom: 12px;
}
</style>
