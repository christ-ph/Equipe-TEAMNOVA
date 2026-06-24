import { createRouter, createWebHistory } from 'vue-router'
import Accueil from '../views/Accueil.vue'
import Connexion from '../views/Connexion.vue'
import ProgrammeRevision from '../views/ProgrammeRevision.vue'
import Exercice from '../views/Exercice.vue'
import PlanRattrapage from '../views/PlanRattrapage.vue'
import DashboardProf from '../views/DashboardProf.vue'
import DashboardNational from '../views/DashboardNational.vue'
import EspaceContenu from '../views/EspaceContenu.vue'

const routes = [
  { path: '/', name: 'accueil', component: Accueil },
  { path: '/connexion', name: 'connexion', component: Connexion },
  { path: '/programme', name: 'programme', component: ProgrammeRevision },
  { path: '/exercice', name: 'exercice', component: Exercice },
  { path: '/rattrapage', name: 'rattrapage', component: PlanRattrapage },
  { path: '/prof', name: 'prof', component: DashboardProf },
  { path: '/national', name: 'national', component: DashboardNational },
  { path: '/contenu', name: 'contenu', component: EspaceContenu },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
