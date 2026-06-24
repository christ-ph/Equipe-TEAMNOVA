<template>
  <div class="page">
    <header class="entete-page">
      <span class="badge badge-ocre">Vision nationale</span>
      <h1>Niveau comparé — 3ème Mathématiques</h1>
      <p class="sous-titre">
        Tous les établissements utilisant un code-classe sur cette notion, à l'échelle du Cameroun
      </p>
    </header>

    <div class="carte">
      <h2 class="titre-section">Évaluation commune — Les fonctions affines</h2>
      <p class="texte-explicatif">
        Chaque mois, une évaluation commune est tirée des contenus validés par tous les
        professeurs affiliés à la classe de 3ème Mathématiques, peu importe leur lycée.
      </p>

      <div v-for="lycee in lycees" :key="lycee.nom" class="ligne-lycee">
        <div class="info-lycee">
          <strong>{{ lycee.nom }}</strong>
          <span class="region-lycee">{{ lycee.region }}</span>
        </div>
        <div class="barre-niveau">
          <div class="barre-fond">
            <div class="barre-remplissage" :style="{ width: lycee.niveau + '%' }"></div>
          </div>
          <span class="valeur-niveau">{{ lycee.niveau }}%</span>
        </div>
      </div>
    </div>

    <div class="carte carte-insight">
      <span class="etiquette">Ce que ça révèle</span>
      <p>
        L'écart entre le lycée le mieux classé et le moins bien classé sur cette notion est de
        <strong>{{ ecartMax }} points</strong>. Cette donnée, invisible jusqu'ici pour les
        professeurs pris isolément, permet de cibler l'accompagnement vers les établissements
        qui en ont le plus besoin.
      </p>
    </div>

    <div class="carte carte-roadmap">
      <span class="etiquette">Prochaine étape (hors MVP)</span>
      <p>
        Mode hors-ligne avec synchronisation différée, pour les zones à connectivité limitée —
        l'élève travaille localement, les données se synchronisent dès qu'une connexion est
        disponible.
      </p>
    </div>

    <button class="bouton bouton-secondaire bouton-large" @click="recommencer">
      ← Revenir à l'accueil
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Données fictives — démontre l'ambition du scénario 11 sans nécessiter une vraie
// infrastructure multi-établissements pour le MVP
const lycees = ref([
  { nom: 'Lycée Bilingue de Yaoundé', region: 'Centre', niveau: 78 },
  { nom: 'Lycée d\'Application de Douala', region: 'Littoral', niveau: 71 },
  { nom: 'Lycée de Maroua', region: 'Extrême-Nord', niveau: 52 },
  { nom: 'Lycée de Bafoussam', region: 'Ouest', niveau: 64 },
])

const ecartMax = ref(26)

function recommencer() {
  sessionStorage.clear()
  router.push('/')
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

.sous-titre {
  color: var(--texte-doux);
  font-size: 14px;
  margin-top: 4px;
}

.titre-section {
  font-size: 18px;
  margin-bottom: 10px;
}

.texte-explicatif {
  color: var(--texte-doux);
  font-size: 13px;
  margin-bottom: 18px;
  line-height: 1.5;
}

.ligne-lycee {
  margin-bottom: 16px;
}

.info-lycee {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
  font-size: 14px;
}

.region-lycee {
  color: var(--texte-doux);
  font-size: 12px;
}

.barre-niveau {
  display: flex;
  align-items: center;
  gap: 10px;
}

.barre-fond {
  flex: 1;
  height: 10px;
  background: var(--bordure);
  border-radius: 100px;
  overflow: hidden;
}

.barre-remplissage {
  height: 100%;
  background: linear-gradient(90deg, var(--ocre), var(--vert-clair));
  border-radius: 100px;
}

.valeur-niveau {
  font-size: 13px;
  font-weight: 700;
  color: var(--vert-profond);
  width: 38px;
  text-align: right;
}

.carte-insight {
  background: #fdf3e3;
  border-color: #f0ddb0;
  line-height: 1.6;
}

.carte-roadmap {
  background: #f1f6f3;
  border-color: #d3e5da;
  line-height: 1.6;
}

.bouton-large {
  width: 100%;
}
</style>
