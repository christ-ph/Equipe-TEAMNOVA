// Service centralisé pour les appels à l'API Groq (groq.com — inférence rapide)
// ⚠️ IMPORTANT : la clé API est lue depuis .env (VITE_GROK_API_KEY)
// Pour la démo/vidéo en local c'est acceptable, mais NE JAMAIS déployer ce frontend
// publiquement avec la clé exposée dans le bundle. Pour un vrai déploiement,
// il faudrait un petit serveur proxy (Node/Express) qui cache la clé.

const GROK_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const MODELE = 'llama-3.3-70b-versatile'
const API_KEY = import.meta.env.VITE_GROK_API_KEY

async function callGrok(systemPrompt, userPrompt) {
  if (!API_KEY) {
    throw new Error('Clé API manquante. Vérifie ton fichier .env (VITE_GROK_API_KEY)')
  }

  const response = await fetch(GROK_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: MODELE,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    }),
  })

  if (!response.ok) {
    const errText = await response.text()
    throw new Error(`Erreur API Groq (${response.status}): ${errText}`)
  }

  const data = await response.json()
  const rawText = data.choices?.[0]?.message?.content ?? ''
  return parseJsonSafely(rawText)
}

// Grok peut parfois entourer le JSON de ```json ... ``` ou de texte — on nettoie avant de parser
function parseJsonSafely(text) {
  const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim()
  try {
    return JSON.parse(cleaned)
  } catch (err) {
    console.error('Échec parsing JSON Grok:', cleaned)
    throw new Error('Réponse Grok mal formée — réessaie')
  }
}

// IMPORTANT : ces prompts sont génériques par conception.
// La plateforme n'est pas limitée à une classe ou une matière — matiere, niveau et
// section (francophone/anglophone) sont des paramètres. Le MVP ne démontre qu'un seul
// parcours (ex: Maths, 3e, section francophone), mais le moteur fonctionne identiquement
// pour n'importe quelle combinaison classe/matière/section : il suffit de changer les
// paramètres passés à genererExercice() et genererPlanRattrapage().

const PROMPT_EXERCICE = `Tu es un générateur d'exercices pour le système éducatif camerounais.
Tu dois créer un exercice qui :
- Porte sur la matière : {matiere}
- Porte sur la notion suivante : {notion}
- Est destiné à des élèves de : {niveau}
- Est rédigé dans la langue d'enseignement de la section : {section} (français si section francophone, anglais si section anglophone)
- Utilise un contexte réaliste et actuel du Cameroun (économie, démographie, agriculture, vie quotidienne)
- Reste strictement au niveau {niveau} — n'utilise pas de notions plus avancées que ce niveau
- Est validable par un professeur (donne aussi la solution complète)
{contexte_cours}
Réponds UNIQUEMENT en JSON avec ce format exact, sans aucun texte avant ou après :
{
  "enonce": "...",
  "donnees": "...",
  "questions": ["...", "..."],
  "solution": "...",
  "notion_evaluee": "...",
  "matiere": "...",
  "niveau": "...",
  "section": "..."
}`

// Bloc injecté dans le prompt seulement si le professeur a renseigné un contenu de cours.
// Ancre l'exercice sur ce qui a réellement été enseigné, plutôt que sur la notion en général.
function construireBlocContexteCours(contexteCours) {
  if (!contexteCours || !contexteCours.trim()) return ''
  return `
IMPORTANT — Le professeur a fourni le contenu exact du cours dispensé. L'exercice DOIT
rester fidèle à ce qui a été enseigné, à ce niveau de détail, sans aller au-delà :
"""
${contexteCours.trim()}
"""
`
}

const PROMPT_RATTRAPAGE = `Tu es un assistant pédagogique pour un système adaptatif couvrant toutes les matières du système éducatif camerounais (francophone et anglophone, de la 6e/Form 1 à la Terminale/Upper Sixth).
Un élève de {classe_actuelle}, dans la matière {matiere}, a échoué à une question sur la notion "{notion_echouee}", qui est en réalité une notion du programme de {niveau_prerequis}.
Rédige ta réponse dans la langue de la section : {section} (français si francophone, anglais si anglophone).

Génère un plan de rattrapage court et actionnable, sans jamais dire à l'élève qu'il "a un niveau faible" — reste encourageant.

Réponds UNIQUEMENT en JSON :
{
  "diagnostic": "explication courte et bienveillante de la lacune détectée",
  "explication_notion": "ré-explication simple de la notion manquante, avec un exemple",
  "exercice_renforcement": "un mini-exercice de 1 question pour vérifier la compréhension",
  "message_eleve": "phrase encourageante affichée à l'élève"
}`

/**
 * Génère un exercice contextualisé.
 * @param {string} matiere - ex: "Mathématiques", "Physique", "English Language"
 * @param {string} notion - ex: "Les fonctions affines"
 * @param {string} niveau - ex: "3ème", "Form 4", "Terminale"
 * @param {string} section - "francophone" | "anglophone"
 * @param {string} contexteCours - optionnel : contenu du cours tel que renseigné par le
 *   professeur dans son Espace Contenu. Si fourni, l'exercice généré reste fidèle à ce
 *   qui a réellement été enseigné plutôt qu'à la notion en général.
 */
export async function genererExercice(matiere, notion, niveau, section = 'francophone', contexteCours = '') {
  const prompt = PROMPT_EXERCICE
    .replace('{matiere}', matiere)
    .replace('{notion}', notion)
    .replace(/{niveau}/g, niveau)
    .replace(/{section}/g, section)
    .replace('{contexte_cours}', construireBlocContexteCours(contexteCours))
  return callGrok(prompt, `Génère l'exercice sur : ${notion}, matière ${matiere}, niveau ${niveau}, section ${section}.`)
}

/**
 * Génère un plan de rattrapage pour une lacune détectée.
 * @param {string} matiere - matière concernée
 * @param {string} classeActuelle - classe actuelle de l'élève
 * @param {string} notionEchouee - notion sur laquelle l'élève a échoué
 * @param {string} niveauPrerequis - niveau où cette notion est normalement enseignée
 * @param {string} section - "francophone" | "anglophone"
 */
export async function genererPlanRattrapage(matiere, classeActuelle, notionEchouee, niveauPrerequis, section = 'francophone') {
  const prompt = PROMPT_RATTRAPAGE
    .replace(/{matiere}/g, matiere)
    .replace('{classe_actuelle}', classeActuelle)
    .replace('{notion_echouee}', notionEchouee)
    .replace('{niveau_prerequis}', niveauPrerequis)
    .replace(/{section}/g, section)
  return callGrok(prompt, `Génère le plan de rattrapage pour la lacune sur : ${notionEchouee} en ${matiere}.`)
}
