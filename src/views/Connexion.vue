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

        <label class="etiquette">Ton email ou numéro de téléphone</label>
        <input
          v-model="contact"
          class="champ champ-espace"
          placeholder="ex : ea.nguemo@email.com"
        />

        <label class="etiquette">Crée un code personnel (4 chiffres)</label>
        <input
          v-model="codePersonnel"
          class="champ champ-espace"
          type="password"
          inputmode="numeric"
          maxlength="4"
          placeholder="ex : 1234"
        />
        <p class="aide-champ">Ce code te permettra de te reconnecter à ton profil.</p>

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

        <button class="bouton bouton-principal bouton-large" :disabled="!peutValider" @click="rejoindreClasse">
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

const prenom = ref('')
const contact = ref('')
const codePersonnel = ref('')
const classe = ref('3ème')
const codeClasse = ref('')
const matricule = ref('')
const erreur = ref('')
const classes = CLASSES_FRANCOPHONES

// Code-classe de démo simulant le scénario : un prof (Mr A) a créé ce code pour sa classe de 3e Maths
const CODES_VALIDES = {
  'MATH3E-A7K2': { prof: 'M. Atangana', matiere: 'Mathématiques', classe: '3ème' },
}

const nomProf = ref('')
const matiereClasse = ref('')

const peutValider = computed(
  () =>
    prenom.value.trim().length > 1 &&
    contact.value.trim().length > 3 &&
    codePersonnel.value.trim().length === 4 &&
    codeClasse.value.trim().length > 0
)

function rejoindreClasse() {
  const code = codeClasse.value.trim().toUpperCase()
  const infosCode = CODES_VALIDES[code]

  if (!infosCode) {
    erreur.value = 'Code-classe invalide. Vérifie-le auprès de ton professeur.'
    return
  }

  erreur.value = ''
  nomProf.value = infosCode.prof
  matiereClasse.value = infosCode.matiere

  // Génération simple d'un matricule numérique — démontre le scénario 2
  const suffixe = Math.floor(1000 + Math.random() * 9000)
  matricule.value = `CM-${classe.value.replace('è', 'e').replace('me', '')}-${suffixe}`

  // On stocke en sessionStorage pour que les écrans suivants connaissent l'élève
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

function continuer() {
  router.push('/programme')
}
</script>

<style scoped>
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
