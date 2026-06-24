<template>
  <div class="page">
    <div class="entete">
      <span class="logo-mark">CN</span>
      <h1>Classe Numérique</h1>
      <p class="sous-titre">Ton parcours, à ton rythme, partout au Cameroun.</p>
    </div>

    <div class="carte">
      <h2 class="titre-section">Rejoindre ma classe</h2>

      <div v-if="!matricule">
        <label class="etiquette">Ton prénom</label>
        <input v-model="prenom" class="champ champ-espace" placeholder="ex : Ea" />

        <label class="etiquette">Ta classe</label>
        <select v-model="classe" class="champ champ-espace">
          <option v-for="c in classes" :key="c" :value="c">{{ c }}</option>
        </select>

        <label class="etiquette">Code-classe fourni par ton professeur</label>
        <input
          v-model="codeClasse"
          class="champ champ-espace"
          placeholder="ex : MATH3E-A7K2"
          @keyup.enter="rejoindreClasse"
        />

        <button 
          class="bouton bouton-principal bouton-large" 
          :disabled="!peutValider" 
          @click="rejoindreClasse"
        >
          Rejoindre la classe
        </button>
        <p v-if="erreur" class="texte-erreur">{{ erreur }}</p>
      </div>

      <div v-else class="confirmation">
        <div class="badge-matricule">
          <span class="etiquette-matricule">Matricule numérique</span>
          <span class="valeur-matricule">{{ matricule }}</span>
        </div>
        <p class="message-bienvenue">
          Bienvenue {{ prenom }} — tu es maintenant inscrit·e dans la classe de
          <strong>{{ classe }} {{ matiereClasse }}</strong> avec
          <strong>{{ nomProf }}</strong>.
        </p>
        <button class="bouton bouton-principal bouton-large" @click="continuer">
          Voir mon programme →
        </button>
      </div>
    </div>

    <p class="note-bas">Code de démonstration : <code>MATH3E-A7K2</code></p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { CLASSES_FRANCOPHONES } from '../data/catalogue'

const router = useRouter()

// --- Données réactives ---
const prenom = ref('')
const classe = ref('3ème') // Sélection par défaut
const codeClasse = ref('')
const matricule = ref('')
const erreur = ref('')
const classes = CLASSES_FRANCOPHONES

// Infos du prof (seront remplies par le code valide)
const nomProf = ref('')
const matiereClasse = ref('')

// --- Base de données des codes valides (simulée) ---
const CODES_VALIDES = {
  'MATH3E-A7K2': { prof: 'M. Atangana', matiere: 'Mathématiques', classe: '3ème' },
  // Tu peux ajouter d'autres codes ici pour tester
  // 'PHYS4E-B3X9': { prof: 'Mme. Ngo', matiere: 'Physique', classe: '4ème' },
}

// --- CORRECTION 1 : Le computed "peutValider" est réactivé ---
// On ne vérifie QUE les champs visibles (le reste est commenté dans le HTML)
const peutValider = computed(
  () =>
    prenom.value.trim().length > 1 && // Au moins 2 lettres
    codeClasse.value.trim().length > 0 // Le code n'est pas vide
)

// --- CORRECTION 2 : Logique de validation renforcée ---
function rejoindreClasse() {
  const code = codeClasse.value.trim().toUpperCase()
  const infosCode = CODES_VALIDES[code]

  // 1. Vérifier si le code existe dans la BDD
  if (!infosCode) {
    erreur.value = '❌ Code-classe invalide. Vérifie-le auprès de ton professeur.'
    return
  }

  // 2. Vérifier si le code correspond à la classe sélectionnée par l'élève
  if (infosCode.classe !== classe.value) {
    erreur.value = `⚠️ Ce code est réservé à la classe ${infosCode.classe}. Sélectionne la bonne classe dans la liste.`
    return
  }

  // --- Tout est bon, on valide l'inscription ---
  erreur.value = ''
  nomProf.value = infosCode.prof
  matiereClasse.value = infosCode.matiere

  // Génération du matricule (comme tu l'avais fait)
  const suffixe = Math.floor(1000 + Math.random() * 9000)
  matricule.value = `CM-${classe.value.replace('è', 'e').replace('me', '')}-${suffixe}`

  // Stockage dans sessionStorage pour les autres pages
  sessionStorage.setItem(
    'eleve',
    JSON.stringify({
      prenom: prenom.value,
      classe: classe.value,
      matricule: matricule.value,
      prof: nomProf.value,
      matiere: matiereClasse.value,
      section: 'francophone',
    })
  )
}

// --- Redirection vers le programme ---
function continuer() {
  router.push('/programme')
}
</script>

<style scoped>
/* Tes styles sont parfaits, je ne les modifie pas */
.entete {
  text-align: center;
  margin-bottom: 28px;
}
.logo-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: var(--vert-profond);
  color: white;
  font-family: var(--police-titre);
  font-weight: 700;
  font-size: 18px;
  margin-bottom: 12px;
}
.sous-titre {
  color: var(--texte-doux);
  margin-top: 6px;
  font-size: 15px;
}
.titre-section {
  font-size: 20px;
  margin-bottom: 18px;
}
.champ-espace {
  margin-bottom: 16px;
}
.aide-champ {
  font-size: 12px;
  color: var(--texte-doux);
  margin: -10px 0 16px;
}
.bouton-large {
  width: 100%;
  margin-top: 8px;
}
.texte-erreur {
  color: var(--alerte);
  font-size: 14px;
  margin-top: 10px;
}
.badge-matricule {
  background: linear-gradient(135deg, var(--vert-profond), var(--vert-clair));
  border-radius: 12px;
  padding: 20px;
  color: white;
  margin-bottom: 18px;
  text-align: center;
}
.etiquette-matricule {
  display: block;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  opacity: 0.85;
  margin-bottom: 6px;
}
.valeur-matricule {
  font-family: var(--police-titre);
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.03em;
}
.message-bienvenue {
  text-align: center;
  color: var(--texte);
  line-height: 1.5;
  margin-bottom: 18px;
}
.note-bas {
  text-align: center;
  color: var(--texte-doux);
  font-size: 13px;
  margin-top: 24px;
}
.note-bas code {
  background: var(--bordure);
  padding: 2px 6px;
  border-radius: 4px;
}
</style>