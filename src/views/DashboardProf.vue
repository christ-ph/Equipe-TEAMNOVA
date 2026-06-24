<template>
  <div class="page">
    <header class="entete-page">
      <span class="badge badge-ocre">Espace professeur</span>
      <h1>{{ eleve.prof || 'M. Atangana' }}</h1>
      <p class="sous-titre">Classe : {{ eleve.classe || '3ème' }} — {{ eleve.matiere || 'Mathématiques' }} · Code MATH3E-A7K2</p>
    </header>

    <div class="carte">
      <h2 class="titre-section">Suivi des élèves</h2>
      <div v-for="el in elevesSuivis" :key="el.matricule" class="ligne-eleve">
        <div class="info-eleve">
          <strong>{{ el.prenom }}</strong>
          <span class="matricule-eleve">{{ el.matricule }}</span>
        </div>
        <div class="statut-eleve">
          <span v-if="el.lacune" class="badge badge-alerte">{{ el.lacune }}</span>
          <span v-else class="badge badge-succes">À jour</span>
        </div>
      </div>
    </div>

    <div class="carte">
      <h2 class="titre-section">Réponses des élèves à valider</h2>
      <p class="texte-explicatif">
        Ces réponses ont été soumises via les exercices générés par la plateforme.
        Validez chaque réponse, ou proposez votre propre correction.
      </p>

      <div v-if="reponsesEleves.length === 0" class="etat-vide">
        Aucune réponse soumise pour le moment. Les réponses des élèves apparaîtront ici
        dès qu'ils auront fait l'exercice du jour.
      </div>

      <div v-for="(rep, i) in reponsesEleves" :key="i" class="bloc-reponse">
        <div class="entete-reponse">
          <strong>{{ rep.prenom }}</strong>
          <span class="matricule-eleve">{{ rep.matricule }} · {{ rep.date }}</span>
        </div>

        <p class="enonce-rappel">{{ rep.enonce }}</p>

        <div class="champ-lecture">
          <span class="etiquette">Réponse de l'élève</span>
          <p>{{ rep.reponse }}</p>
        </div>

        <div class="champ-lecture champ-lecture-ia">
          <span class="etiquette">Solution générée par la plateforme</span>
          <p>{{ rep.solutionAttendue }}</p>
        </div>

        <label class="etiquette champ-espace-haut">Votre correction (optionnel)</label>
        <textarea
          v-model="rep.correctionProf"
          class="champ champ-correction"
          rows="3"
          placeholder="Ajoutez ou corrigez la solution proposée par la plateforme…"
        ></textarea>

        <div class="boutons-validation">
          <button
            class="bouton bouton-principal"
            @click="validerReponse(i)"
          >
            {{ rep.valide ? '✓ Validé' : 'Valider cette réponse' }}
          </button>
        </div>
      </div>
    </div>

    <button class="bouton bouton-secondaire bouton-large" @click="ouvrirEspaceContenu">
      Gérer mon programme et mes cours →
    </button>

    <button class="bouton bouton-secondaire bouton-large" @click="voirDashboardNational">
      Voir le niveau de ma classe vs. les autres lycées →
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const eleve = ref({})
const reponsesEleves = ref([])

// Données simulées — démontre le scénario 9 : suivi par élève des lacunes et de l'avancement
const elevesSuivis = ref([
  { prenom: 'Ea', matricule: 'CM-3E-4821', lacune: 'Fonctions (notion de 4ème)' },
  { prenom: 'Brice', matricule: 'CM-3E-2290', lacune: null },
  { prenom: 'Sandra', matricule: 'CM-3E-7733', lacune: 'Calcul littéral (notion de 4ème)' },
  { prenom: 'Junior', matricule: 'CM-3E-1054', lacune: null },
])

onMounted(() => {
  const data = sessionStorage.getItem('eleve')
  if (data) {
    eleve.value = JSON.parse(data)
    // On ajoute l'élève actuel en tête de liste s'il a une lacune en cours
    const notionEnDifficulte = sessionStorage.getItem('notionEnDifficulte')
    if (notionEnDifficulte) {
      elevesSuivis.value[0] = {
        prenom: eleve.value.prenom,
        matricule: eleve.value.matricule,
        lacune: notionEnDifficulte,
      }
    }
  }

  const reponses = JSON.parse(sessionStorage.getItem('reponsesEleves') || '[]')
  reponsesEleves.value = reponses.map((r) => ({ ...r, correctionProf: r.correctionProf || '', valide: r.valide || false }))
})

function validerReponse(index) {
  reponsesEleves.value[index].valide = true
  sessionStorage.setItem('reponsesEleves', JSON.stringify(reponsesEleves.value))
}

function ouvrirEspaceContenu() {
  router.push('/contenu')
}

function voirDashboardNational() {
  router.push('/national')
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
}

.titre-section {
  font-size: 18px;
  margin-bottom: 16px;
}

.ligne-eleve {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid var(--bordure);
}

.ligne-eleve:last-child {
  border-bottom: none;
}

.info-eleve {
  display: flex;
  flex-direction: column;
}

.matricule-eleve {
  font-size: 12px;
  color: var(--texte-doux);
}

.texte-explicatif {
  color: var(--texte-doux);
  font-size: 13px;
  margin-bottom: 14px;
}

.etat-vide {
  color: var(--texte-doux);
  font-size: 14px;
  text-align: center;
  padding: 24px 10px;
  background: var(--fond);
  border-radius: 8px;
}

.bloc-reponse {
  border: 1px solid var(--bordure);
  border-radius: 10px;
  padding: 16px;
  margin-bottom: 14px;
}

.entete-reponse {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 10px;
}

.enonce-rappel {
  font-size: 13px;
  color: var(--texte-doux);
  font-style: italic;
  margin-bottom: 12px;
  line-height: 1.5;
}

.champ-lecture {
  background: var(--fond);
  border-radius: 8px;
  padding: 10px 12px;
  margin-bottom: 10px;
  font-size: 14px;
}

.champ-lecture p {
  margin: 4px 0 0;
  line-height: 1.5;
}

.champ-lecture-ia {
  background: #f1f6f3;
}

.champ-correction {
  font-family: var(--police-corps);
  resize: vertical;
}

.champ-espace-haut {
  margin-top: 4px;
}

.boutons-validation {
  display: flex;
  gap: 10px;
}

.bouton-large {
  width: 100%;
  margin-top: 8px;
}
</style>
