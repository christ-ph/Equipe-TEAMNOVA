// Banque d'exercices de secours (fallback), utilisée si l'appel Grok échoue ou
// met trop de temps à répondre pendant le tournage de la démo.
// Organisée par clé "section/classe/matiere/notion" — même logique générique que
// le reste de la plateforme : on pourrait ajouter une entrée pour n'importe quelle
// combinaison classe/matière/section, ce n'est pas réservé à la 3e Maths.

export const EXERCICES_SECOURS = {
  'francophone/3ème/Mathématiques/Les fonctions affines': {
    enonce:
      "Une coopérative agricole de la région de l'Ouest vend du cacao. Le prix de vente dépend de la quantité livrée par les producteurs.",
    donnees:
      "Pour une livraison de x kilogrammes de cacao, le prix payé au producteur est donné par P(x) = 1200x + 5000 (en FCFA), où 5000 FCFA correspond à une prime fixe de transport.",
    questions: [
      "Quel est le prix payé pour une livraison de 50 kg de cacao ?",
      "Un producteur a reçu 65 000 FCFA. Quelle quantité de cacao a-t-il livrée ?",
      "Cette fonction P(x) = 1200x + 5000 est-elle une fonction affine ou linéaire ? Justifie.",
    ],
    solution:
      "1) P(50) = 1200×50 + 5000 = 65 000 FCFA. 2) 65000 = 1200x + 5000 → x = 60000/1200 = 50 kg. 3) C'est une fonction affine (forme ax+b avec b=5000 ≠ 0), pas linéaire.",
    notion_evaluee: 'Les fonctions affines',
    matiere: 'Mathématiques',
    niveau: '3ème',
    section: 'francophone',
  },
}

export function getExerciceSecours(section, classe, matiere, notion) {
  const cle = `${section}/${classe}/${matiere}/${notion}`
  return EXERCICES_SECOURS[cle] ?? null
}

export const PLAN_RATTRAPAGE_SECOURS = {
  diagnostic:
    "Tu maîtrises bien le calcul, mais la notion de fonction (vue en 4ème) a besoin d'un petit rappel avant d'aller plus loin avec les fonctions affines.",
  explication_notion:
    "Une fonction associe à chaque nombre x un unique résultat. Par exemple, si f(x) = x + 3, alors f(2) = 5 : on remplace x par 2 et on calcule.",
  exercice_renforcement: "Si f(x) = 2x + 1, calcule f(4).",
  message_eleve: "Pas de souci, c'est une étape normale — on reprend juste ce point et tu repars directement après !",
}
