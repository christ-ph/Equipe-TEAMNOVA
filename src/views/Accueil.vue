<template>
  <div class="page">
    <div class="entete">
      <span class="logo-mark">CN</span>
      <h1>Classe Numérique</h1>
      <p class="sous-titre">Une plateforme adaptative pour l'école camerounaise.</p>
    </div>

    <div class="carte carte-probleme">
      <span class="etiquette">Le constat</span>
      <h2 class="titre-section">Six défis structurels</h2>
      <ul class="liste-defis">
        <li>Coupures d'électricité fréquentes</li>
        <li>Zones rurales sans connectivité haut débit</li>
        <li>Inégalités urbain / périphérique, filles / garçons</li>
        <li>Plus de 280 langues, deux sous-systèmes (FR/EN)</li>
        <li>Classes surchargées — parfois 80 élèves par professeur</li>
        <li>Manque de ressources pédagogiques adaptées au contexte local</li>
      </ul>
    </div>

    <div class="carte carte-solution">
      <span class="etiquette etiquette-claire">La réponse</span>
      <h2 class="titre-section titre-clair">Une classe numérique adaptative</h2>
      <p class="texte-solution">
        Chaque élève rejoint la classe de son professeur via un code unique. La
        plateforme génère des exercices contextualisés au Cameroun, détecte les
        lacunes en temps réel, et propose un plan de rattrapage — sans jamais faire
        perdre le fil du programme de la classe. Le professeur garde la main : il
        dépose son cours, valide les exercices, et corrige les réponses.
      </p>
      <div class="etapes-cles">
        <div class="etape">
          <span class="numero-etape">1</span>
          <span>L'élève rejoint sa classe avec un code professeur</span>
        </div>
        <div class="etape">
          <span class="numero-etape">2</span>
          <span>La plateforme adapte le programme et les exercices</span>
        </div>
        <div class="etape">
          <span class="numero-etape">3</span>
          <span>Le professeur valide, corrige, et suit chaque élève</span>
        </div>
      </div>
    </div>

    <button class="bouton bouton-principal bouton-large" @click="commencer">
      Découvrir la démonstration →
    </button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function commencer() {
  router.push('/connexion')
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

.carte-probleme {
  border-left: 4px solid var(--alerte);
}

.carte-solution {
  background: var(--vert-profond);
  border-color: var(--vert-profond);
}

.titre-section {
  font-size: 19px;
  margin: 4px 0 14px;
}

.titre-clair {
  color: white;
}

.etiquette-claire {
  color: #cfe5da;
}

.liste-defis {
  margin: 0;
  padding-left: 20px;
  line-height: 1.9;
  font-size: 14px;
  color: var(--texte);
}

.texte-solution {
  color: white;
  line-height: 1.6;
  font-size: 14px;
  margin-bottom: 18px;
}

.etapes-cles {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.etape {
  display: flex;
  align-items: center;
  gap: 12px;
  color: white;
  font-size: 14px;
}

.numero-etape {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--ocre);
  color: white;
  font-weight: 700;
  font-size: 13px;
  flex-shrink: 0;
}

.bouton-large {
  width: 100%;
}
</style>
