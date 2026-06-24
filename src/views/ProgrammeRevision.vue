<template>
  <div class="page">
    <header class="entete-page">
      <span class="badge badge-ocre">{{ eleve.matricule }}</span>
      <h1>Mon programme</h1>
      <p class="sous-titre">{{ eleve.classe }} · {{ eleve.matiere }} · {{ eleve.prof }}</p>
    </header>

    <div v-if="!niveauChoisi" class="carte">
      <h2 class="titre-section">Quel rythme veux-tu viser ?</h2>
      <p class="texte-explicatif">
        La plateforme adapte ton programme de révision selon l'objectif que tu choisis.
      </p>
      <div class="options-niveau">
        <button
          v-for="n in niveaux"
          :key="n.id"
          class="carte-option"
          @click="choisirNiveau(n)"
        >
          <strong>{{ n.label }}</strong>
          <span>{{ n.description }}</span>
        </button>
      </div>
    </div>

    <div v-else>
      <div class="carte">
        <div class="ligne-titre-badge">
          <h2 class="titre-section">Ton programme de la semaine</h2>
          <span class="badge badge-succes">{{ niveauChoisi.label }}</span>
        </div>

        <div v-for="jour in semaine" :key="jour.nom" class="ligne-jour" :class="{ 'jour-actif': jour.special }">
          <div class="jour-nom">{{ jour.nom }}</div>
          <div class="jour-contenu">
            <span>{{ jour.activite }}</span>
            <span v-if="jour.horaire" class="horaire">{{ jour.horaire }}</span>
          </div>
        </div>
      </div>

      <div class="carte carte-info">
        <p>
          <strong>Pourquoi le dimanche 17h–19h ?</strong> Ton cours de
          {{ eleve.matiere }} a lieu le jeudi. La plateforme place ta révision le
          dimanche soir pour que tu arrives au cours avec les bases fraîches —
          sans jamais perdre le fil.
        </p>
      </div>

      <button class="bouton bouton-principal bouton-large" @click="commencerExercice">
        Commencer la révision de ce soir →
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const eleve = ref({})
const niveauChoisi = ref(null)

const niveaux = [
  { id: 'consolidation', label: 'Consolidation', description: 'Bien ancrer les bases, à son rythme' },
  { id: 'standard', label: 'Standard', description: 'Suivre le programme de la classe' },
  { id: 'excellence', label: 'Excellence', description: "Viser le meilleur niveau, exercices renforcés" },
]

const semaine = [
  { nom: 'Lundi', activite: 'Cours en classe — Mathématiques' },
  { nom: 'Mardi', activite: 'Pas de révision programmée' },
  { nom: 'Mercredi', activite: 'Pas de révision programmée' },
  { nom: 'Jeudi', activite: 'Cours en classe — Mathématiques' },
  { nom: 'Vendredi', activite: 'Pas de révision programmée' },
  { nom: 'Samedi', activite: 'Pas de révision programmée' },
  {
    nom: 'Dimanche',
    activite: 'Révision : Les fonctions affines',
    horaire: '17h – 19h',
    special: true,
  },
]

onMounted(() => {
  const data = sessionStorage.getItem('eleve')
  if (!data) {
    router.push('/connexion')
    return
  }
  eleve.value = JSON.parse(data)
})

function choisirNiveau(n) {
  niveauChoisi.value = n
  sessionStorage.setItem('niveauObjectif', n.id)
}

function commencerExercice() {
  router.push('/exercice')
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
  font-size: 19px;
  margin-bottom: 14px;
}

.texte-explicatif {
  color: var(--texte-doux);
  font-size: 14px;
  margin-bottom: 18px;
}

.options-niveau {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.carte-option {
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: left;
  background: var(--fond);
  border: 1.5px solid var(--bordure);
  border-radius: 10px;
  padding: 14px 16px;
  cursor: pointer;
  font-family: var(--police-corps);
}

.carte-option:hover {
  border-color: var(--ocre);
  background: #fdf8ee;
}

.carte-option strong {
  color: var(--vert-profond);
  font-size: 15px;
}

.carte-option span {
  color: var(--texte-doux);
  font-size: 13px;
}

.ligne-titre-badge {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.ligne-jour {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid var(--bordure);
  font-size: 14px;
}

.ligne-jour:last-child {
  border-bottom: none;
}

.jour-nom {
  font-weight: 600;
  width: 90px;
  color: var(--texte);
}

.jour-contenu {
  flex: 1;
  display: flex;
  justify-content: space-between;
  color: var(--texte-doux);
}

.jour-actif {
  background: #fdf3e3;
  border-radius: 8px;
  padding: 10px 10px;
  margin: 2px 0;
}

.jour-actif .jour-contenu {
  color: var(--ocre);
  font-weight: 600;
}

.horaire {
  font-weight: 700;
}

.carte-info {
  background: #f1f6f3;
  border-color: #d3e5da;
  font-size: 14px;
  color: var(--texte);
  line-height: 1.5;
}

.bouton-large {
  width: 100%;
}
</style>
