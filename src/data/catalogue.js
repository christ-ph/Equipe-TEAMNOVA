// Catalogue de référence de la plateforme.
// Ce fichier prouve que l'architecture couvre TOUTES les classes, matières et sections —
// même si le MVP filmé ne fait vivre qu'un seul parcours (ex: Maths / 3e / francophone)
// par souci de temps. Ajouter une classe ou une matière = ajouter une ligne ici,
// aucune logique de service (grokService.js) n'a besoin d'être modifiée.

export const SECTIONS = ['francophone', 'anglophone']

export const CLASSES_FRANCOPHONES = [
  '6ème', '5ème', '4ème', '3ème',
  '2nde', '1ère', 'Terminale',
]

export const CLASSES_ANGLOPHONES = [
  'Form 1', 'Form 2', 'Form 3', 'Form 4', 'Form 5',
  'Lower Sixth', 'Upper Sixth',
]

export const MATIERES_FRANCOPHONES = [
  'Mathématiques', 'Physique', 'Chimie', 'SVT', 'Français',
  'Histoire-Géographie', 'Anglais', 'Philosophie',
]

export const MATIERES_ANGLOPHONES = [
  'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English Language',
  'History', 'French', 'Literature in English',
]

// Le MVP démontre uniquement cette entrée du catalogue — choix de démo, pas limite technique
export const PARCOURS_DEMO_MVP = {
  section: 'francophone',
  classe: '3ème',
  matiere: 'Mathématiques',
  notionPrincipale: 'Les fonctions affines',
  notionPrerequis: 'Les fonctions (notion introduite en 4ème)',
}

export function getClassesParSection(section) {
  return section === 'anglophone' ? CLASSES_ANGLOPHONES : CLASSES_FRANCOPHONES
}

export function getMatieresParSection(section) {
  return section === 'anglophone' ? MATIERES_ANGLOPHONES : MATIERES_FRANCOPHONES
}
