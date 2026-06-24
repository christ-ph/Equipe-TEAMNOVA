# Classe Numérique — MVP

Prototype démonstratif pour la vidéo de présentation.

## Démarrage rapide (5 minutes)

```bash
unzip edtech-mvp.zip
cd edtech-mvp
npm install
cp .env.example .env
```

Ouvre `.env` et remplace la valeur par ta vraie clé API Groq :
```
VITE_GROK_API_KEY=gsk_...
```

Puis lance :
```bash
npm run dev
```

Ouvre l'URL affichée (en général `http://localhost:5173`).

⚠️ Le projet utilise l'API **Groq** (groq.com, inférence rapide Llama 3.3), pas l'API
xAI/Grok. Le nom de variable d'env (`VITE_GROK_API_KEY`) a été conservé tel quel pour ne
pas casser ta config existante, mais c'est bien une clé Groq (préfixe `gsk_...`) qu'il
faut y mettre.

## Parcours à filmer

**Ordre recommandé (montre le lien cours du prof → exercice IA → correction) :**

1. **Page d'accueil** (`/`) → présentation du problème éducatif et de la solution,
   clic sur "Découvrir la démonstration"
2. **Espace contenu prof** (`/contenu`, accessible aussi depuis `/prof`) → taper un court
   extrait de cours (ex: définition de la fonction affine), indiquer la notion ciblée,
   cliquer "Enregistrer"
3. **Connexion élève** (`/connexion`) → prénom, contact, code personnel à 4 chiffres,
   classe, code-classe `MATH3E-A7K2` → matricule généré
4. **Programme de révision** → choisir un niveau (ex: "Standard") → calendrier avec
   dimanche 17h-19h en évidence
5. **Exercice** → bandeau vert "Exercice généré à partir du cours déposé par M. Atangana"
   (car l'étape 2 a été faite) → l'élève tape une réponse dans le champ texte → clique
   "Non, c'est difficile" (pour déclencher la démo du rattrapage) ou "Oui, j'ai répondu"
6. **Plan de rattrapage** (si "difficile") → généré par l'IA → "Valider et reprendre le cours"
7. **Dashboard prof** (`/prof`) → la réponse de l'élève apparaît, avec la solution IA et un
   champ pour que le prof tape sa propre correction → "Valider cette réponse"
8. **Dashboard national** → mockup de comparaison inter-établissements (scénario 11)

## ⚠️ Avant le tournage : test à blanc obligatoire

Teste le parcours complet AU MOINS une fois avant de filmer, pour :
- Vérifier que ta clé Groq fonctionne et que la réponse arrive rapidement (Groq est
  généralement très rapide, quelques secondes)
- Si l'API est lente ou échoue, le système bascule automatiquement sur l'exercice de
  secours pré-écrit (cacao / coopérative agricole) — la démo continue de fonctionner,
  juste avec un contenu fixe au lieu de généré.

## Important — sécurité de la clé API

Le fichier `.env` n'est PAS inclus dans le zip (il est dans .gitignore) — tu dois le
créer toi-même avec ta clé. Ne déploie JAMAIS ce frontend tel quel sur un hébergement
public (Vercel, Netlify, etc.) sans passer par un petit serveur proxy : la clé API serait
visible dans le code JS téléchargé par n'importe quel visiteur. Pour la démo locale et
le tournage, ce n'est pas un risque puisque ça tourne uniquement sur ta machine.

## Ce qui est généralisable vs. ce qui est démontré

Le moteur (services/grokService.js, data/catalogue.js) est écrit de façon générique :
matière, niveau/classe et section (francophone/anglophone) sont des paramètres, pas des
valeurs codées en dur. Le MVP ne fait vivre qu'un seul parcours (Mathématiques, 3ème,
francophone) par choix de démonstration — c'est cet argument d'architecture qu'il faut
expliciter dans le pitch vidéo.

## Limites connues (à mentionner honnêtement dans le pitch, pas à cacher)

- **Authentification simplifiée** : le code personnel à 4 chiffres simule une vérification
  d'identité mais n'est pas un vrai système d'auth sécurisé (pas de hash, pas de vraie BDD).
  Suffisant pour démontrer l'intention, pas pour un déploiement réel.
- **Pas de mode hors-ligne** : nécessite une connexion internet active pour fonctionner,
  ce qui reste la limite la plus importante du projet vis-à-vis du contexte camerounais
  (zones rurales, coupures électriques). Présenté comme roadmap, pas implémenté.
- **Une seule langue locale n'est pas couverte** : le MVP couvre francophone/anglophone,
  pas les 280 langues locales mentionnées dans le constat initial.

## Structure du projet

```
src/
  views/
    Accueil.vue              → écran 0 : présentation problème/solution
    Connexion.vue             → écran 1 : inscription élève + code-classe + code personnel
    ProgrammeRevision.vue     → écran 2 : choix de niveau + calendrier de révision
    Exercice.vue              → écran 3 : exercice généré par IA + champ de réponse élève
    PlanRattrapage.vue        → écran 4 : détection de lacune + plan de rattrapage généré
    DashboardProf.vue         → écran 5 : réponses élèves, validation, correction prof
    DashboardNational.vue     → écran 6 : mockup comparaison inter-établissements
    EspaceContenu.vue         → écran 7 : prof saisit programme + contenu du cours du jour
  services/
    grokService.js            → appels API Groq (génériques : matière/niveau/section en paramètres)
  data/
    catalogue.js              → classes, matières, sections (FR + EN) — preuve de généralisation
    exercicesSecours.js       → contenu de secours si l'API échoue pendant le tournage
  router/
    index.js                  → navigation entre les 8 écrans
  style.css                   → tokens de design (couleurs, typographie)
```
